import test from 'node:test'
import assert from 'node:assert/strict'
import { toCode } from './password.js'

test('toCode', () => {
  assert.equal(toCode('iupe'), 'IUPE')
  assert.equal(toCode('ìưpế'), 'IUPE')
  assert.equal(toCode(' đ-15 03'), 'D1503')
})
