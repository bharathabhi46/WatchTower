import assert from 'node:assert/strict';
import test from 'node:test';
import { heuristicAnalyze } from '../src/services/scoringService.js';

test('heuristic analysis returns structured request and response fields', () => {
  const result = heuristicAnalyze({
    type: 'message',
    content: 'Urgent: verify your password and account now.'
  });

  assert.equal(typeof result.requestSummary, 'string');
  assert.ok(result.requestSummary.length > 0);
  assert.equal(typeof result.responseSummary, 'string');
  assert.ok(result.responseSummary.length > 0);
  assert.equal(typeof result.confidence, 'number');
  assert.ok(result.confidence >= 0 && result.confidence <= 100);
});
