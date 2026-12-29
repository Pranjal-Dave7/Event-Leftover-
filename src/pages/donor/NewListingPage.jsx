import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ListingForm } from '../../components/listings/ListingForm';
import { analyzeListing, evaluateSafetyRules } from '../../services/aiAnalysis';
import { useAppState } from '../../context/AppStateContext';

export function NewListingPage() {
  const navigate = useNavigate();
  const { currentUser } = useAppState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (currentUser?.is_suspended) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-base font-bold text-red-400 mb-1">Account Suspended</h2>
        <p className="text-xs text-slate-400">Suspended accounts cannot post new surplus listings.</p>
      </div>
    );
  }

  const handleFormSubmit = async (draft) => {
    setError('');
    setLoading(true);
    try {
      // 1. Evaluate safety rules
      const safetyResult = evaluateSafetyRules(draft);
      if (!safetyResult.allowed) {
        throw new Error(safetyResult.blockReason);
      }

      // 2. Call Gemini AI analysis with timeout fallback
      let analysisResult;
      try {
        analysisResult = await Promise.race([
          analyzeListing(draft),
          new Promise((_, reject) => setTimeout(() => reject(new Error('AI timeout')), 8000))
        ]);
      } catch (err) {
        // A5 fallback
        analysisResult = {
          category: 'Prepared Food',
          tags: [draft.diet === 'veg' ? 'Veg' : 'Non-veg'],
          est_servings: Number(draft.quantity) || 25,
          warnings: ['AI analysis timed out — listed as Not AI-checked.'],
          ai_checked: false
        };
      }

      // Pass draft, analysis, and effective expiry via router state to AI Review page
      navigate('/donor/ai-review', {
        state: {
          draft,
          analysisResult,
          effectiveExpiresAt: safetyResult.effectiveExpiresAt,
          ruleWarnings: safetyResult.warnings
        }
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
        <p className="text-xs text-slate-400">Fill in details in under 30 seconds</p>
      </div>

      {error && <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-xs p-3 rounded-xl">{error}</div>}

      <ListingForm onSubmit={handleFormSubmit} submitButtonText={loading ? 'Analyzing with Gemini & Rules...' : 'Run AI & Safety Check'} />
    </div>
  );
}
