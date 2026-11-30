# DriveSafe SDK

> Speed-gated touch enforcement for gig-economy driver apps — a B2B SDK concept with a working core prototype and interactive mobile-friendly simulator.

**Status: prototype / investor demo.** The TypeScript core engine and web simulator are implemented. The simulator uses synthetic speed and GPS inputs; this repository is not yet integrated with a production driver application or a live telematics device.

## What the prototype demonstrates

- Speed-gated touch shield (default threshold: 15 km/h).
- Stationary debounce before unlocking after a stop.
- Always-available SOS and navigation touch targets.
- Driver infraction and strike tracking.
- Bengaluru hotspot geofencing using Haversine distance.
- Session metrics and demo insurer audit payload export.
- Mobile-responsive simulator suitable for an investor walkthrough.

## Important limitations

- The browser simulator uses simulated speed and GPS coordinates, not live phone sensors.
- Real Android / React Native driver-app integration is not implemented.
- The insurer payload's `signature` and `encryptedBlob` are demo Base64 fields, **not cryptographic signing or encryption**. Do not use them for insurer verification or treat them as tamper-proof.
- Hotspot coordinates are prototype seed data and must be validated against an authoritative, maintained dataset before operational use.
- Distance is accumulated from plausible sequential GPS fixes; it is still a prototype metric and needs field validation.

## Run locally

Requires Node.js 22.12+.

```bash
git clone https://github.com/tony2613/DriveSafe.git
cd DriveSafe
npm ci
npm run dev
```

## Validate and build

```bash
npm run build
```

This runs TypeScript checking and creates the production site in `dist/`.

## Deploy to Render

A `render.yaml` Blueprint is included for a Render Static Site.

1. Push this repository branch to GitHub.
2. In Render, choose **New → Blueprint** and connect `tony2613/DriveSafe`.
3. Select the `stabilize-render-deploy` branch while reviewing the Blueprint.
4. Confirm the `drivesafe-demo` Static Site service and deploy.
5. Open the generated `onrender.com` HTTPS URL on your phone. Add it to your home screen for a clean demo shortcut.

The Blueprint runs `npm ci && npm run build`, publishes `dist/`, and rewrites routes to `index.html`.

## Project structure

```
DriveSafe/
├── sdk/
│   ├── types.ts
│   ├── hotspots.ts
│   ├── engine.ts
│   └── index.ts
├── index.html
├── main.ts
├── style.css
├── package.json
├── package-lock.json
├── tsconfig.json
└── render.yaml
```

## Roadmap

- [ ] Automated unit and integration tests for state transitions and telemetry.
- [ ] Real GPS / fused-location adapter and Android SDK wrapper.
- [ ] React Native integration example.
- [ ] Server-side cryptographic signing and secure telemetry ingestion.
- [ ] Remotely maintained hotspot dataset.
- [ ] Fleet dashboard and insurer integrations.

## License

MIT — see [LICENSE](LICENSE).
