import test from 'node:test';
import assert from 'node:assert/strict';
import { DriveSafeEngine } from '../sdk/engine.ts';

function reading(timestamp: number, latitude: number, longitude: number, speedKmh = 0) {
  return {
    timestamp,
    latitude,
    longitude,
    speedKmh,
    accelerometerG: { x: 0, y: 0, z: 1 }
  };
}

test('counts a hotspot again after the vehicle exits and re-enters', () => {
  const engine = new DriveSafeEngine();
  const standard = { lat: 12.9716, lon: 77.6412 };
  const silkBoard = { lat: 12.9177, lon: 77.6238 };

  engine.processTelematics(reading(1_000, standard.lat, standard.lon));
  engine.processTelematics(reading(61_000, silkBoard.lat, silkBoard.lon));
  engine.processTelematics(reading(121_000, standard.lat, standard.lon));
  engine.processTelematics(reading(181_000, silkBoard.lat, silkBoard.lon));

  assert.equal(engine.generateInsurerAuditPayload().hotspotTransits, 2);
  engine.destroy();
});

test('accumulates distance from plausible sequential GPS fixes', () => {
  const engine = new DriveSafeEngine();
  engine.processTelematics(reading(1_000, 12.9716, 77.6412));
  engine.processTelematics(reading(61_000, 12.9726, 77.6412));

  const distance = engine.generateInsurerAuditPayload().totalDistanceKm;
  assert.ok(distance > 0.10 && distance < 0.12, `expected about 0.111 km, got ${distance}`);
  engine.destroy();
});

test('ignores implausible GPS jumps when accumulating distance', () => {
  const engine = new DriveSafeEngine();
  engine.processTelematics(reading(1_000, 12.9716, 77.6412));
  engine.processTelematics(reading(2_000, 13.5, 77.6412));

  assert.equal(engine.generateInsurerAuditPayload().totalDistanceKm, 0);
  engine.destroy();
});
