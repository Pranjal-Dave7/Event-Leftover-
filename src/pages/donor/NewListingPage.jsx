import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ListingForm } from '../../components/listings/ListingForm';
import { analyzeListing, evaluateSafetyRules } from '../../services/aiAnalysis';
import { useAppState } from '../../context/AppStateContext';
import { PageHeader } from '../../components/ui/PageHeader';
import { ErrorBanner } from '../../components/ui/WarningBanner';
import { ShieldAlert } from 'lucide-react';

export function NewListingPage() {
  const navigate = useNavigate();
  const { currentUser } = useAppState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (currentUser?.is_suspended) {
    return (
      <div className="surface-panel rounded-2xl p-8 flex flex-col items-center justify-center text-center border-red-500/25">
        <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/25 flex items-center justify-center text-red-400 mb-4">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <h2 className="text-base font-extrabold text-red-300 mb-1">Account Suspended</h2>
        <p className="text-xs text-slate-400 max-w-xs">
          Suspended accounts cannot post new surplus listings. Contact an admin for review.
        </p>
      </div>
    );
  }

  const handleFormSubmit = async (draft) => {
    setError('');
    setLoading(true);
    try {
      const safetyResult = evaluateSafetyRules(draft);
      if (!safetyResult.allowed) {
        throw new Error(safetyResult.blockReason);
      }

      let analysisResult;
      try {
        analysisResult = await Promise.race([
          analyzeListing(draft),
          new Promise((_, reject) => setTimeout(() => reject(new Error('AI timeout')), 8000))
        ]);
      } catch (err) {
        analysisResult = {
          category: 'Prepared Food',
          tags: [draft.diet === 'veg' ? 'Veg' : 'Non-veg'],
          est_servings: Number(draft.quantity) || 25,
          warnings: ['AI analysis timed out — listed as Not AI-checked.'],
          ai_checked: false
        };
      }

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
    <div className="space-y-5">
      <PageHeader
        eyebrow="Donor workspace"
        title="Post Surplus Food"
        subtitle="Fill in the details in under 30 seconds — we'll check freshness rules automatically."
      />

      <ErrorBanner>{error}</ErrorBanner>

      <ListingForm
        onSubmit={handleFormSubmit}
        submitButtonText={loading ? 'Analyzing with Gemini & Rules...' : 'Run AI & Safety Check'}
      />
    </div>
  );
}
