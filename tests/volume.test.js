import { test } from 'node:test'
import assert from 'node:assert/strict'
import { measure, total, sample } from '../src/volume.js'

test('house and garage use separate average heights', () => {
  assert.deepEqual(sample().map(row => measure(row).height), [13, 10])
  assert.deepEqual(sample().map(row => measure(row).volume), [15600, 4000])
  assert.equal(total(sample()), 19600)
})
test('a missing or invalid dimension blocks the whole result', () => {
  for (const value of ['', ' ', '-3', 0, Infinity, '8ft', '1e9', '1,5', '2.1234', '10001']) {
    const rows = sample()
    rows[1].length = value
    assert.ok(measure(rows[1]).errors.length)
    assert.equal(total(rows), null)
  }
  assert.equal(total([]), null)
})
test('accepts level roofs and rejects a reversed roof', () => {
  const row = { ...sample()[0], peak:10 }
  assert.equal(total([row]), 12000)
  assert.equal(total([{ ...row, peak:9 }]), null)
})
test('round only at display and keep reset independent', () => {
  const row = {eave:1,peak:1,length:1,width:1.004}
  assert.equal(total([row,row]),2.008)
  sample()[0].peak=1
  assert.equal(total(sample()),19600)
})
