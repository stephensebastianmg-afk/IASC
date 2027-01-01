# Clearway

Flood-aware routes for wheelchair users and walkers. Mark the water, find a way round, and see who is trapped on streets that are still dry.

## Pages

| Page | What it does |
|---|---|
| Home (`index.html`) | Drag a water gauge to see who it stops |
| Route map (`app.html`) | Mark floods and barriers, and get a route and directions for each traveller |
| Who's trapped (`plan.html`) | Dry streets with no way to a safe place, and which street or path matters most |
| RiverWatch (`riverwatch.html`) | Whether a city's river is forecast to be unusually high |
| Tests (`lab.html`) | Routing checked on many trips with made-up floods |

## How it works

- Roads come from OpenStreetMap and are split into pieces of 15 m or less, so a flood in the middle of a long road is not missed.
- Routes use Dijkstra's algorithm and skip water at or beyond each traveller's limit. Deeper water also costs more, so a route does not wade to save a few metres.
- Default depth limits: wheelchair 5 cm, cautious walking 10 cm, walking 30 cm. These are our own assumptions and can be changed in the app.
- Moving water: a traveller's depth limit is halved in flowing water and quartered in fast water (our assumption). Water is also blocked when depth times speed reaches 0.3 m²/s for walking, 0.15 for cautious walking or 0.1 for wheelchairs, or when speed reaches 2 m/s. The 0.3 value follows [Australian flood hazard guideline 7-3](https://knowledge.aidr.org.au/media/3518/adr-guideline-7-3.pdf).
- Leave-by time checks each road at the minute you would reach it, assuming marked water rises steadily.
- Barriers (steps, a broken kerb, a closed road) can be marked for wheelchairs only or for everyone. They travel with shared links.
- In Jakarta the map asks [PetaBencana](https://docs.petabencana.id/) for flooded areas and shows them only if it answers. Its levels cover whole neighbourhoods, so the top of each depth range is used.
- For the demo, step and surface tags are fetched from OpenStreetMap when online. In areas you search, named shops and public buildings are used as landmarks in the directions.
- A button switches the interface between English and Indonesian. The wording lives in `i18n.js`.

## Run it

It is a static site with no build step. From this folder:

```
python -m http.server 8000
```

Then open `http://localhost:8000`. To publish it, upload all the files to a GitHub repository and turn on GitHub Pages.

An internet connection is needed for map tiles, new areas, place search and river data.

## Results

500 trips with 8 made-up floods each, on the Pluit demo roads, still water, seed 1:

| Traveller | Usual route too deep | Another way found | No way through |
|---|---|---|---|
| Wheelchair | 93 | 86 | 7 |
| Walking, cautious | 85 | 78 | 7 |
| Walking | 54 | 50 | 4 |

Run `node test.js` for the checks and `node study.js` to repeat the table.

## The older Jakarta river model

A logistic regression in `riverwatch.json`, trained with `riverwatch_train.py`, whose rain and flow weights cannot go below zero. Retested on 2021 to 2024 it caught 51 of 75 high-flow days with 121 false alarms. The simple "river is already high" rule caught 27 with 48 false alarms. It predicts river flow, not street flooding.

## Limits

- This is a prototype, not an official warning. Always check the street yourself.
- Live flood data is thin. The PetaBencana feed often fails to answer, and it has not been tested here against a real response. Otherwise the map only knows what users mark.
- Kerbs, slopes and many surfaces are not checked. Steps are only avoided where OpenStreetMap records them.
- The Indonesian wording has not been checked by a native speaker.
- Photos of floods and reports shared between everyone would need a server, which this static site does not have.
- The floods in the tests are invented, so the results show how routing behaves, not real-world safety.
- The safe places in the demo are examples, not real shelters.
- RiverWatch looks at river flow, not street flooding. It uses no tide or drainage data.
- The world river comparison has not been tested against real flood records.

## Data and libraries

- Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), search by Nominatim
- Weather and river data from [Open-Meteo](https://open-meteo.com/)
- Maps drawn with [Leaflet](https://leafletjs.com/)

## Credits

Prototype by Northshore Mobility. Assisted with AI tools.
