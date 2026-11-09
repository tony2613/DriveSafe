# DriveSafe SDK

> Speed-gated touch enforcement for gig-economy driver apps — a B2B SDK that keeps riders' eyes on the road, and turns telematics into insurer-grade safety data.

**Status: working prototype.** Core SDK engine and an interactive web simulator are implemented and functional. Not yet integrated with a production driver app.

---

## The problem

Delivery and ride-hailing riders interact with order chats, earnings screens and navigation while riding. Consumer "do not disturb while driving" modes are optional, easy to dismiss, and can't tell a driver from a passenger. Fleets pay for the resulting accidents through insurance, vehicle damage and missed shifts — but have no enforcement point inside the apps their riders already use.

## What the SDK does

DriveSafe embeds inside the fleet's driver app and enforces touch discipline based on live vehicle speed:

- **Passive speed telematics** — ingests a speed/GPS/accelerometer stream (`processTelematics`), tracks peak and average speed, distance and hotspot transits per session.
- **Touch shield above 15 km/h** — while the vehicle moves, taps on restricted UI (chat, earnings, profile) are intercepted and logged as infractions; navigation map and SOS stay touchable.
- **Stationary debounce** — when speed drops to 0 (e.g. at a red light), the screen stays locked for a configurable 4-second countdown before unlocking.
- **Emergency punch-through** — SOS and emergency-dispatch targets are always allowed, under any speed condition.
- **Accident-hotspot geofencing** — built-in Haversine geofence engine with a seed matrix of six Bengaluru Traffic Police accident blackspots; inside a hotspot the strike policy switches to zero-tolerance (first infraction = rating penalty).
- **Strike state machine** — 3 warning strikes in standard zones, then a driver-rating penalty; zero-tolerance mode inside hotspots; safety score tracked per session.
- **Insurer payload export** — `generateInsurerAuditPayload()` emits a structured session report (infractions, coordinates, speeds, hotspot transits) designed for fleet underwriters.

> **Note on the payload format:** the current signature/`encryptedBlob` fields use a **demo base64 encoding**, not cryptographic signing or encryption. Real payload signing (HMAC or similar, key held server-side) is on the roadmap. Do not treat current payloads as tamper-proof.

## Quickstart & simulator

Requires Node.js 18+.

```bash
git clone https://github.com/tony2613/DriveSafe.git
cd DriveSafe
npm install
npm run dev
```

Then open the printed local URL to use the interactive Telematics Cockpit: drag vehicle speed, switch GPS location between standard and blackspot zones, fire test scenarios (red-light stop, blocked tap, SOS at speed), and export a sample insurer payload.

## Project structure

```
DriveSafe/
├── sdk/
│   ├── types.ts       # Core TypeScript data contracts & payload models
│   ├── hotspots.ts    # BTP accident blackspot matrix & Haversine geofence engine
│   ├── engine.ts      # State machine, touch-shield evaluation, debounce timer
│   └── index.ts       # SDK public entrypoint (createDriveSafeSDK)
├── index.html         # Interactive simulator web app
├── main.ts            # Simulator wiring and event dispatch
├── style.css          # Simulator UI
└── package.json       # Project configuration (Vite + TypeScript)
```

## Configuration

```ts
createDriveSafeSDK({
  speedThresholdKmh: 15,        // shield engages at/above this speed
  stationaryDebounceSeconds: 4, // unlock delay after stopping
  zeroToleranceInHotspots: true,
  maxWarningStrikes: 3
});
```

## Roadmap

- [ ] React Native / Android SDK wrapper for real driver apps
- [ ] Real telematics sources (GPS + fused location) instead of simulator input
- [ ] Cryptographically signed insurer payloads
- [ ] Hotspot matrix as a remotely-updatable dataset (any city)
- [ ] Fleet dashboard: driver safety scores, infraction analytics

## License

MIT — see [LICENSE](LICENSE).
