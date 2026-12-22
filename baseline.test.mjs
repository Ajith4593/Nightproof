import test from 'node:test';
import assert from 'node:assert/strict';
import cases from './baseline.json' with {type: 'json'};
import canary from './canary.json' with {type: 'json'};
import {rules, meets, evaluate} from './release.mjs';

test('baseline cases agree with the service', () => {
  assert.equal(rules.length, 16);
  assert.equal(cases.length, 17);
  for (const {metric, value, expected} of cases) {
    const rule = rules.find(r => r.metric === metric);
    assert.ok(rule, metric);
    assert.equal(meets(rule, value), expected, metric);
  }
});

test('healthy canary ships, while missing or invalid data holds a release', () => {
  assert.deepEqual(evaluate(canary), {decision:'SHIP', failed:[]});
  for (const bad of [undefined, null, 4.2, -1, '100', Number.NaN]) {
    const result = evaluate({...canary, latencyP95Ms:bad});
    assert.deepEqual(result, {decision:'HOLD', failed:['latencyP95Ms']});
  }
});
