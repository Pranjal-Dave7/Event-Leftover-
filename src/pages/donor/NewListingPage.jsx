import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ListingForm } from "../../components/listings/ListingForm";
import { evaluateSafetyRules, analyzeListing } from "../../services/aiAnalysis";
import { useAppState } from "../../context/AppStateContext";
import { supabase } from "../../supabaseClient";

export function NewListingPage() {
  const navigate = useNavigate();
  const { currentUser } = useAppState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (currentUser?.is_suspended) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-base font-bold text-red-400 mb-1">
          Account Suspended
        </h2>
        <p className="text-xs text-slate-400">
          Suspended accounts cannot post new surplus listings.
        </p>
      </div>
    );
  }

  const handleFormSubmit = async (draft) => {
    setError("");
    setLoading(true);
    try {
      const defaultTemp =
        draft.storage === "hot_held"
          ? 65
          : draft.storage === "refrigerated"
            ? 4
            : 25;

      const draftWithTemp = {
        ...draft,
        temperatureC: draft.temperatureC ?? defaultTemp,
      };

      // 1. Evaluate safety rules
      const safetyResult = evaluateSafetyRules(draftWithTemp);
      if (!safetyResult.allowed) {
        throw new Error(safetyResult.blockReason);
      }

      // 2 & 3. Run analysis and geocoding in parallel with a 3-second timeout
      const geocodeAddress = async (address) => {
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 3000);
          const geoRes = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
              `${address}, Gujarat, India`,
            )}`,
            { signal: controller.signal },
          );
          clearTimeout(timeoutId);
          const geoData = await geoRes.json();
          if (geoData && geoData[0]) {
            return {
              lat: Number(geoData[0].lat),
              lng: Number(geoData[0].lon),
            };
          }
        } catch (geoErr) {
          console.warn(
            "Geocoding failed, continuing without coordinates:",
            geoErr,
          );
        }
        return { lat: null, lng: null };
      };

      const [analysisResult, { lat, lng }] = await Promise.all([
        analyzeListing(draftWithTemp),
        geocodeAddress(draft.address),
      ]);

      // 4. Save directly to Supabase with donor_id
      const { error: dbError } = await supabase.from("listings").insert([
        {
          donor_id: currentUser?.id || null,
          item: draft.item,
          quantity: Number(draft.quantity),
          unit: draft.unit,
          diet: draft.diet,
          prepared_at: draft.prepared_at,
          storage: draft.storage,
          pickup_by: draft.pickup_by,
          address: draft.address,
          notes: draft.notes || null,
          status: "available",
          lat,
          lng,
        },
      ]);

      if (dbError) {
        throw new Error(`Database error: ${dbError.message}`);
      }

      // 5. Move to review page
      navigate("/donor/ai-review", {
        state: {
          draft: { ...draft, lat, lng, donor_id: currentUser?.id },
          analysisResult,
          effectiveExpiresAt: safetyResult.effectiveExpiresAt,
          ruleWarnings: safetyResult.warnings,
        },
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col space-y-4 py-2">
      <div>
        <h2 className="font-bold text-base text-white">Post Surplus Food</h2>
        <p className="text-xs text-slate-400">
          Fill in details in under 30 seconds
        </p>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-xs p-3 rounded-xl">
          {error}
        </div>
      )}

      <ListingForm
        onSubmit={handleFormSubmit}
        submitButtonText={loading ? "Saving..." : "Submit Listing"}
      />
    </div>
  );
}
