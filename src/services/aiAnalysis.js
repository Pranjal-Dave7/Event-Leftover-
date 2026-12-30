// /**
//  * @file aiAnalysis.js
//  * Seam for Gemini food analysis & safety rules engine.
//  * PRD Section 5: Gemini categorizes, suggests tags, estimates servings.
//  * Safety rules engine enforces hard limits (cannot be overridden by AI).
//  */

// export async function analyzeListing(draft) {
//   // Simulate Gemini API network call latency (approx 800ms)
//   await new Promise((resolve) => setTimeout(resolve, 800));

//   const text = (draft.item + ' ' + (draft.notes || '')).toLowerCase();

//   // Deterministic mock categorization
//   let category = 'Prepared Hot Meal';
//   const tags = ['Veg', 'Cooked rice', 'Gluten'];
//   if (text.includes('chicken') || text.includes('meat') || text.includes('fish') || text.includes('egg')) {
//     tags[0] = 'Non-veg';
//     if (text.includes('egg')) tags.push('Egg');
//   }
//   if (text.includes('milk') || text.includes('cheese') || text.includes('paneer') || text.includes('curd') || text.includes('dal')) {
//     tags.push('Dairy');
//   }
//   if (text.includes('sandwich') || text.includes('salad') || text.includes('cold')) {
//     category = 'Cold Buffet Items';
//   }

//   const est_servings = Number(draft.quantity) || 25;
//   const warnings = [];

//   if (draft.storage === 'room-temp') {
//     warnings.push('Room temperature storage selected — strict 2-hour freshness limit applies.');
//   } else if (draft.storage === 'hot-held') {
//     warnings.push('Hot-held storage selected — must be maintained at 60°C or above.');
//   } else if (draft.storage === 'refrigerated') {
//     warnings.push('Refrigerated storage selected — ensure uninterrupted cold chain.');
//   }

//   return {
//     category,
//     tags,
//     est_servings,
//     warnings,
//     ai_checked: true
//   };
// }

// export function evaluateSafetyRules(draft) {
//   const preparedTime = new Date(draft.prepared_at).getTime();
//   const pickupTime = new Date(draft.pickup_by).getTime();
//   const now = Date.now();

//   const elapsedHours = (now - preparedTime) / (1000 * 60 * 60);

//   let maxAllowedHours = 2; // room-temp default
//   if (draft.storage === 'hot-held') maxAllowedHours = 4;
//   if (draft.storage === 'refrigerated') maxAllowedHours = 24;

//   const maxAllowedExpiry = preparedTime + maxAllowedHours * 60 * 60 * 1000;
//   const effectiveExpiresAt = Math.min(pickupTime, maxAllowedExpiry);

//   if (effectiveExpiresAt <= now) {
//     return {
//       allowed: false,
//       blockReason: `Food has exceeded the maximum safety limit for ${draft.storage} storage (${maxAllowedHours} hours from preparation).`,
//       warnings: [],
//       effectiveExpiresAt: new Date(effectiveExpiresAt).toISOString()
//     };
//   }

//   const warnings = [];
//   const timeRemainingHours = (effectiveExpiresAt - now) / (1000 * 60 * 60);

//   if (draft.storage === 'room-temp' && timeRemainingHours < 0.5) {
//     warnings.push('Warning: Less than 30 minutes remaining on room-temperature storage limit.');
//   }
//   if (draft.storage === 'hot-held' && timeRemainingHours < 1) {
//     warnings.push('Warning: Less than 1 hour remaining on hot-held storage limit.');
//   }

//   return {
//     allowed: true,
//     blockReason: null,
//     warnings,
//     effectiveExpiresAt: new Date(effectiveExpiresAt).toISOString()
//   };
// }

// // TODO: Supabase Edge Function integration
// // export async function callGeminiEdgeFunction(draft) { ... }

// Maximum storage time in hours

const STORAGE_LIMITS = {
  room_temperature: 2,
  hot_held: 4,
  refrigerated: 24,
};

// Main food safety function
export function evaluateSafetyRules(food) {
  const now = new Date();

  const preparedAt = new Date(food.preparedAt || food.prepared_at);
  const pickupBy = new Date(food.pickupBy || food.pickup_by || food.expires_at);

  const storage = food.storage || food.storage_type;
  const temperature = Number(
    food.temperatureC ?? food.temperature_c ?? food.temp_c,
  );

  // Step 1: Validate dates
  if (
    isNaN(preparedAt.getTime()) ||
    isNaN(pickupBy.getTime()) ||
    preparedAt > now ||
    pickupBy <= preparedAt
  ) {
    return {
      allowed: false,
      blockReason: "Invalid preparation or pickup time.",
    };
  }

  // Step 2: Validate storage method
  if (!(storage in STORAGE_LIMITS)) {
    return {
      allowed: false,
      blockReason: "Invalid storage method.",
    };
  }

  // Step 3: Check storage temperature
  if (typeof temperature !== "number" || !Number.isFinite(temperature)) {
    return {
      allowed: false,
      blockReason: "Valid storage temperature is required.",
    };
  }

  if (storage === "hot_held" && temperature < 60) {
    return {
      allowed: false,
      blockReason: "Hot-held food must be maintained at 60°C or above.",
    };
  }

  if (storage === "refrigerated" && temperature > 5) {
    return {
      allowed: false,
      blockReason: "Refrigerated food must be maintained at 5°C or below.",
    };
  }

  // Step 4: Apply time limits
  let maxHours = STORAGE_LIMITS[storage];
  const warnings = [];

  // Special rule for hot weather
  if (storage === "room_temperature" && temperature > 32) {
    maxHours = 1;
    warnings.push("Hot weather warning: 1-hour limit applied.");
  }

  // Step 5: Calculate expiry
  const safetyExpiry = new Date(
    preparedAt.getTime() + maxHours * 60 * 60 * 1000,
  );

  const expiry = new Date(Math.min(safetyExpiry.getTime(), pickupBy.getTime()));

  const remainingMs = expiry.getTime() - now.getTime();
  const remainingHours = remainingMs / 3600000;

  // Step 6: Block expired food
  if (remainingMs <= 0) {
    return {
      allowed: false,
      blockReason: "Food has exceeded its allowed time.",
      effectiveExpiresAt: expiry.toISOString(),
      warnings,
    };
  }

  // Step 7: Generate warnings
  if (storage === "room_temperature" && remainingMs < 30 * 60 * 1000) {
    warnings.push("Less than 30 minutes remaining.");
  }

  if (storage === "hot_held" && remainingHours < 1) {
    warnings.push("Less than 1 hour remaining.");
  }

  if (
    storage === "refrigerated" &&
    ["Cooked rice", "Dairy", "Meat"].some((tag) => food.tags?.includes(tag))
  ) {
    warnings.push("Check refrigerated cooked rice, dairy or meat carefully.");
  }

  // Step 8: Return result
  return {
    allowed: true,
    blockReason: "",
    effectiveExpiresAt: expiry.toISOString(),
    remainingMinutes: Math.floor(remainingMs / 60000),
    warnings,
  };
}

export async function analyzeListing(food) {
  const safety = evaluateSafetyRules(food);
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  // Fallback object in case the API key is missing or the request fails
  const fallbackResult = {
    category: food.category || "Prepared Food",
    tags: [food.diet === "veg" ? "Veg" : "Non-veg", ...(food.tags || [])],
    est_servings: Number(food.quantity || food.est_servings) || 25,
    warnings: [],
    ai_checked: false,
  };

  if (!apiKey) {
    console.warn("VITE_GEMINI_API_KEY is missing. Using fallback.");
    return fallbackResult;
  }

  const prompt = `
You are a food safety assistant for a surplus food donation app.
Analyze this food listing and respond ONLY with a valid JSON object (no markdown, no backticks):

Food item: ${food.item}
Quantity: ${food.quantity} ${food.unit}
Diet: ${food.diet}
Storage: ${food.storage}
Notes: ${food.notes || "None"}

Return this exact JSON structure:
{
  "category": "short category name e.g. Prepared Hot Meal, Cold Buffet, Bakery",
  "tags": ["array of short allergen/food tags e.g. Veg, Dairy, Cooked rice, Gluten"],
  "est_servings": number (integer estimate based on quantity and unit),
  "warnings": ["array of 1-2 short food safety warnings if relevant, or empty array"]
}
`.trim();

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${apiKey}`,
      // `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      },
    );

    if (!response.ok) {
      const errBody = await response.text();
      console.error("Gemini error details:", errBody);
      throw new Error(`Gemini API error: ${response.status} - ${errBody}`);
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const cleanedJson = rawText.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleanedJson);

    return {
      category: parsed.category || fallbackResult.category,
      tags:
        Array.isArray(parsed.tags) && parsed.tags.length > 0
          ? parsed.tags
          : fallbackResult.tags,
      est_servings: Number(parsed.est_servings) || fallbackResult.est_servings,
      warnings: parsed.warnings || [],
      ai_checked: true,
    };
  } catch (err) {
    console.error("Gemini analysis failed, using fallback:", err);
    return fallbackResult;
  }
}
