import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { TagEditor } from '../../components/listings/TagEditor';
import { WarningBanner, ErrorBanner } from '../../components/ui/WarningBanner';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { PageHeader } from '../../components/ui/PageHeader';
import { api } from '../../services/api';
import { Cpu, CheckCircle, Sparkles, BadgeCheck } from 'lucide-react';

export function AiReviewPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state;

  if (!state) {
    navigate('/donor/new');
    return null;
  }

  const { draft, analysisResult, effectiveExpiresAt, ruleWarnings } = state;
  const [tags, setTags] = useState(analysisResult.tags || []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePublish = async () => {
    setError('');
    setLoading(true);
    try {
      await api.createListing(draft, { ...analysisResult, tags }, effectiveExpiresAt);
      navigate('/donor/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Step 2 of 2"
        title="AI Analysis & Safety Review"
        subtitle="Confirm tags and review warnings before publishing your listing."
      />

      <ErrorBanner>{error}</ErrorBanner>

      {(ruleWarnings?.length > 0 || analysisResult.warnings?.length > 0) && (
        <div className="space-y-2">
          {ruleWarnings?.map((w, idx) => (
            <WarningBanner key={`rule-${idx}`}>{w}</WarningBanner>
          ))}
          {analysisResult.warnings?.map((w, idx) => (
            <WarningBanner key={`ai-${idx}`}>{w}</WarningBanner>
          ))}
        </div>
      )}

      <Card className="space-y-3">
        <div className="flex items-center gap-2 pb-1 border-b border-hairline">
          <Cpu className="w-4 h-4 text-emerald-400" />
          <h3 className="text-xs font-bold text-ink">Analysis summary</h3>
        </div>
        <div className="flex justify-between items-center text-xs gap-3">
          <span className="text-slate-400">Food category</span>
          <span className="inline-flex items-center gap-1.5 font-bold text-emerald-300">
            <Sparkles className="w-3.5 h-3.5" />
            {analysisResult.category}
          </span>
        </div>
        <div className="flex justify-between items-center text-xs gap-3">
          <span className="text-slate-400">Estimated servings</span>
          <span className="font-bold text-ink">~{analysisResult.est_servings} servings</span>
        </div>
        <div className="flex justify-between items-center text-xs gap-3">
          <span className="text-slate-400">AI status</span>
          <span
            className={`inline-flex items-center gap-1.5 font-bold ${
              analysisResult.ai_checked ? 'text-emerald-300' : 'text-amber-300'
            }`}
          >
            <BadgeCheck className="w-3.5 h-3.5" />
            {analysisResult.ai_checked ? 'Gemini Flash checked' : 'Not AI-checked (fallback)'}
          </span>
        </div>
      </Card>

      <Card>
        <TagEditor tags={tags} onChange={setTags} />
      </Card>

      <Button onClick={handlePublish} disabled={loading} size="lg">
        <CheckCircle className="w-4 h-4" />
        {loading ? 'Publishing...' : 'Publish Listing Now'}
      </Button>
    </div>
  );
}
