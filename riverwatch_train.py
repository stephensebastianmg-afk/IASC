"""Retrain the Jakarta river model with rain periods that do not overlap, and compare it with a simple rule.
Run in Google Colab or with: pip install requests numpy scipy ; python riverwatch_train.py
It writes riverwatch.json only if the model beats "warn if the river is already high"."""
import json
import numpy as np
import requests
from scipy.optimize import minimize

LAT, LON = -6.15, 106.9
FEATURES = ["rain", "rain_prev2", "rain_prev4", "flow"]


def daily(url, name):
    r = requests.get(url, params={"latitude": LAT, "longitude": LON, "start_date": "2000-01-01",
                                  "end_date": "2024-12-31", "daily": name, "timezone": "auto"}, timeout=120)
    r.raise_for_status()
    d = r.json()["daily"]
    return dict(zip(d["time"], d[name]))


def build(rain, flow):
    days = sorted(set(rain) & set(flow))
    rows = []
    for i in range(6, len(days) - 1):
        week = [rain[d] for d in days[i - 6:i + 1]]
        f, nxt = flow[days[i]], flow[days[i + 1]]
        if any(v is None for v in week + [f, nxt]):
            continue
        rows.append((days[i], [week[6], sum(week[4:6]), sum(week[:4]), f], nxt))
    return rows


def score(warn, truth):
    caught = int((warn & truth).sum())
    false = int((warn & ~truth).sum())
    return caught, false


def fit(rows, threshold):
    """Logistic regression whose rain and flow weights cannot go below zero, so more rain never lowers the score."""
    X = np.array([r[1] for r in rows])
    y = np.array([r[2] > threshold for r in rows], dtype=float)
    mean, std = X.mean(0), X.std(0)
    Z = (X - mean) / std
    weight = np.where(y == 1, len(y) / (2 * y.sum()), len(y) / (2 * (len(y) - y.sum())))

    def loss(p):
        z = Z @ p[:-1] + p[-1]
        err = weight * (1 / (1 + np.exp(-z)) - y)
        value = np.sum(weight * (np.logaddexp(0, z) - y * z)) + 0.5 * p[:-1] @ p[:-1]
        return value, np.append(Z.T @ err + p[:-1], err.sum())

    p = minimize(loss, np.zeros(5), jac=True, method="L-BFGS-B", bounds=[(0, None)] * 4 + [(None, None)]).x
    return mean, std, p[:-1], p[-1]


def predict(model, rows):
    mean, std, coef, intercept = model
    X = np.array([r[1] for r in rows])
    return 1 / (1 + np.exp(-((X - mean) / std @ coef + intercept)))


def f1(warn, truth):
    caught, false = score(warn, truth)
    return 2 * caught / (int(truth.sum()) + caught + false) if caught else 0.0


def main(rain, flow):
    rows = build(rain, flow)
    train = [r for r in rows if r[0] < "2021"]
    test = [r for r in rows if r[0] >= "2021"]
    threshold = float(np.percentile([r[2] for r in train], 95))
    # choose the warning cutoff on 2017-2020, never on the test years
    early = [r for r in train if r[0] < "2017"]
    check = [r for r in train if r[0] >= "2017"]
    probs = predict(fit(early, threshold), check)
    check_truth = np.array([r[2] > threshold for r in check])
    cutoff = float(max(np.arange(0.3, 0.96, 0.01), key=lambda c: f1(probs > c, check_truth)))
    model = fit(train, threshold)
    mean, std, coef, intercept = model
    truth = np.array([r[2] > threshold for r in test])
    caught, false = score(predict(model, test) > cutoff, truth)
    base_caught, base_false = score(np.array([r[1][3] for r in test]) > threshold, truth)
    print("high-flow days in the test years:", int(truth.sum()))
    print(f"model:       caught {caught}, false alarms {false}")
    print(f"simple rule: caught {base_caught}, false alarms {base_false}")
    print("weights:", dict(zip(FEATURES, coef.round(3))))

    def balance(c, f):
        return 2 * c / (int(truth.sum()) + c + f) if c else 0.0

    print(f"cutoff chosen: {cutoff:.2f}")
    if balance(caught, false) <= balance(base_caught, base_false):
        print("NOT saved: it does not beat the simple rule. Keep the old warning about the model.")
        return
    out = {"features": FEATURES, "mean": mean.tolist(), "std": std.tolist(), "coef": coef.tolist(),
           "intercept": float(intercept), "cutoff": cutoff, "threshold_m3s": threshold, "lat": LAT, "lon": LON,
           "test_high_flow_days": int(truth.sum()), "test_caught": caught, "test_false_alarms": false}
    json.dump(out, open("riverwatch.json", "w"), indent=1)
    try:
        from google.colab import files
        files.download("riverwatch.json")
    except ImportError:
        pass
    print("saved riverwatch.json; upload it, then remove the 'known fault' wording in riverwatch.html")


if __name__ == "__main__":
    main(daily("https://archive-api.open-meteo.com/v1/archive", "precipitation_sum"),
         daily("https://flood-api.open-meteo.com/v1/flood", "river_discharge"))
