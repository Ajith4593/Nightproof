// Sample service policy. Thresholds are illustrative, integer-valued and inclusive.
import rules from './rules.json' with {type:'json'};
export {rules};

export function meets(rule, value) {
  if (!Number.isSafeInteger(value) || value < 0) return false;
  if (rule.op === '<=') return value <= rule.limit;
  if (rule.op === '>=') return value >= rule.limit;
  throw new Error('Unknown rule operator');
}

export function evaluate(metrics, policy = rules) {
  const failed = policy.filter(r => !meets(r, metrics[r.metric])).map(r => r.metric);
  return { decision: failed.length ? 'HOLD' : 'SHIP', failed };
}
