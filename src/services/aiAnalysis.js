/**
 * @file aiAnalysis.js
 * Seam for Gemini food analysis & safety rules engine.
 * PRD Section 5: Gemini categorizes, suggests tags, estimates servings.
 * Safety rules engine enforces hard limits (cannot be overridden by AI).
 */

export async function analyzeListing(draft) {
  // Simulate Gemini API network call latency (approx 800ms)
  await new Promise((resolve) => setTimeout(resolve, 800));

  const text = (draft.item + ' ' + (draft.notes || '')).toLowerCase();
  
  // Deterministic mock categorization
  let category = 'Prepared Hot Meal';
  const tags = ['Veg', 'Cooked rice', 'Gluten'];
  if (text.includes('chicken') || text.includes('meat') || text.includes('fish') || text.includes('egg')) {
    tags[0] = 'Non-veg';
    if (text.includes('egg')) tags.push('Egg');
  }
  if (text.includes('milk') || text.includes('cheese') || text.includes('paneer') || text.includes('curd') || text.includes('dal')) {
    tags.push('Dairy');
  }
  if (text.includes('sandwich') || text.includes('salad') || text.includes('cold')) {
    category = 'Cold Buffet Items';
  }

  const est_servings = Number(draft.quantity) || 25;
  const warnings = [];

  if (draft.storage === 'room-temp') {
    warnings.push('Room temperature storage selected — strict 2-hour freshness limit applies.');
  } else if (draft.storage === 'hot-held') {
    warnings.push('Hot-held storage selected — must be maintained at 60°C or above.');
  } else if (draft.storage === 'refrigerated') {
    warnings.push('Refrigerated storage selected — ensure uninterrupted cold chain.');
  }

  return {
    category,
    tags,
    est_servings,
    warnings,
    ai_checked: true
  };
}

export function evaluateSafetyRules(draft) {
  const preparedTime = new Date(draft.prepared_at).getTime();
  const pickupTime = new Date(draft.pickup_by).getTime();
  const now = Date.now();

  const elapsedHours = (now - preparedTime) / (1000 * 60 * 60);

  let maxAllowedHours = 2; // room-temp default
  if (draft.storage === 'hot-held') maxAllowedHours = 4;
  if (draft.storage === 'refrigerated') maxAllowedHours = 24;

  const maxAllowedExpiry = preparedTime + maxAllowedHours * 60 * 60 * 1000;
  const effectiveExpiresAt = Math.min(pickupTime, maxAllowedExpiry);

  if (effectiveExpiresAt <= now) {
    return {
      allowed: false,
      blockReason: `Food has exceeded the maximum safety limit for ${draft.storage} storage (${maxAllowedHours} hours from preparation).`,
      warnings: [],
      effectiveExpiresAt: new Date(effectiveExpiresAt).toISOString()
    };
  }

  const warnings = [];
  const timeRemainingHours = (effectiveExpiresAt - now) / (1000 * 60 * 60);

  if (draft.storage === 'room-temp' && timeRemainingHours < 0.5) {
    warnings.push('Warning: Less than 30 minutes remaining on room-temperature storage limit.');
  }
  if (draft.storage === 'hot-held' && timeRemainingHours < 1) {
    warnings.push('Warning: Less than 1 hour remaining on hot-held storage limit.');
  }

  return {
    allowed: true,
    blockReason: null,
    warnings,
    effectiveExpiresAt: new Date(effectiveExpiresAt).toISOString()
  };
}

// TODO: Supabase Edge Function integration
// export async function callGeminiEdgeFunction(draft) { ... }
