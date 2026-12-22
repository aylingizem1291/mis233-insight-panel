# Insight Panel (MIS 233.01 final project, Grafana panel plugin)

Developed by: **YOUR NAME**. Group members: **list them or delete this line**.

## Run
Needs Node 20+ and Docker.

    npm install
    npm test
    npm run build
    docker compose up

Open http://localhost:3000 (admin / admin), then Dashboards, "Insight Panel demo".
Edit the panel and type your name in **Student name**.
To keep it, change `defaultValue: 'YOUR NAME'` in `src/module.ts`, rebuild and restart Grafana.

## How it works
- `src/module.ts` registers the panel and its options.
- `src/InsightPanel.tsx` reads the first numeric field of the Grafana query and draws it as SVG.
- `src/analysis.ts` fits a least-squares line in the browser. The line gives the forecast, and points far from it are anomalies.
- The plugin is unsigned, so `docker-compose.yml` allows it by id.

## Claimed bonus features
- Real query data (existing data source: TestData) and operations on it.
- Options (name, color, mode, threshold, forecast length), hover, responsive sizing.
- AI: a simple client-side model (linear regression) for forecast and anomaly detection.
- Tests, documentation, dashboard JSON.

## Limits
The forecast assumes a linear trend and evenly spaced points. Only the first numeric series is shown.
