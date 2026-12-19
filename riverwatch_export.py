# RiverWatch export for the Clearway site. Paste into ONE Colab cell and run.
# No API key needed. It downloads weather data, so it takes a few minutes.
# It rebuilds the same model as your notebook and downloads riverwatch.json.
import requests, json, numpy as np, pandas as pd
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

LAT, LON = -6.15, 106.90          # same North Jakarta point as the notebook's headline result
START, END, CUTOFF = "2000-01-01", "2024-12-31", 0.60
features = ["rain", "rain_3d", "rain_7d", "flow"]

def fetch(url, **params):
    j = requests.get(url, params=params, timeout=60).json()
    if "daily" not in j:
        raise RuntimeError(f"API problem: {j}")
    return pd.DataFrame(j["daily"])

rain = fetch("https://archive-api.open-meteo.com/v1/archive", latitude=LAT, longitude=LON, start_date=START,
             end_date=END, daily="precipitation_sum", timezone="auto").rename(columns={"time": "date", "precipitation_sum": "rain"})
flow = fetch("https://flood-api.open-meteo.com/v1/flood", latitude=LAT, longitude=LON, start_date=START,
             end_date=END, daily="river_discharge").rename(columns={"time": "date", "river_discharge": "flow"})
df = rain.merge(flow, on="date").dropna()
df["date"] = pd.to_datetime(df["date"])
df["rain_3d"] = df["rain"].rolling(3).sum()
df["rain_7d"] = df["rain"].rolling(7).sum()
df["flow_tomorrow"] = df["flow"].shift(-1)
df = df.dropna().reset_index(drop=True)

train, test = df[df["date"] < "2021-01-01"].copy(), df[df["date"] >= "2021-01-01"].copy()
thr = train["flow"].quantile(0.95)
for part in (train, test):
    part["y"] = (part["flow_tomorrow"] > thr).astype(int)
model = make_pipeline(StandardScaler(), LogisticRegression(class_weight="balanced", max_iter=1000)).fit(train[features], train["y"])

flag = model.predict_proba(test[features])[:, 1] > CUTOFF
y = test["y"].values
caught, false_alarms = int((flag & (y == 1)).sum()), int((flag & (y == 0)).sum())
print(f"Test years: {int(y.sum())} high-flow days, caught {caught}, false alarms {false_alarms}")
print("Your notebook reported: 75 high-flow days, caught 48, false alarms 172. These should match.")

sc, lr = model.named_steps["standardscaler"], model.named_steps["logisticregression"]
json.dump({"features": features, "mean": sc.mean_.tolist(), "std": sc.scale_.tolist(), "coef": lr.coef_[0].tolist(),
           "intercept": float(lr.intercept_[0]), "cutoff": CUTOFF, "threshold_m3s": float(thr), "lat": LAT, "lon": LON,
           "test_high_flow_days": int(y.sum()), "test_caught": caught, "test_false_alarms": false_alarms},
          open("riverwatch.json", "w"), indent=1)
from google.colab import files
files.download("riverwatch.json")
