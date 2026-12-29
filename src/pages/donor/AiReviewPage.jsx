import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { TagEditor } from '../../components/listings/TagEditor';
import { WarningBanner } from '../../components/ui/WarningBanner';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { api } from '../../services/api';
import { Cpu, CheckCircle } from 'lucide-react';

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
      const finalAnalysis = {
        ...analysisResult,
        tags
      };
      await api.createListing(draft, finalAnalysis, effectiveExpiresAt);
      navigate('/donor/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col space-y-4 py-2">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
          <Cpu className="w-4 h-4" />
        </div>
        <div>
          <h2 className="font-bold text-base text-white">AI Analysis & Safety Review</h2>
          <p className="text-xs text-slate-400">Review tags and warnings before publishing</p>
        </div>
      </div>

      {error && <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-xs p-3 rounded-xl">{error}</div>}

      {ruleWarnings && ruleWarnings.map((w, idx) => (
        <WarningBanner key={idx}>{w}</WarningBanner>
      ))}

      {analysisResult.warnings && analysisResult.warnings.map((w, idx) => (
        <WarningBanner key={idx}>{w}</WarningBanner>
      ))}

      <Card className="space-y-3">
        <div className="flex justify-between items-center text-xs border-b border-slate-800 pb-2">
          <span className="text-slate-400">Food Category:</span>
          <span className="text-emerald-400 font-semibold">{analysisResult.category}</span>
        </div>
        <div className="flex justify-between items-center text-xs border-b border-slate-800 pb-2">
          <span className="text-slate-400">Estimated Servings:</span>
          <span className="text-white font-medium">~{analysisResult.est_servings} servings</span>
        </div>
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-400">AI Status:</span>
          <span className="text-emerald-400 font-medium">
            {analysisResult.ai_checked ? 'Gemini Flash Verified' : 'Not AI-checked (Fallback)'}
          </span>
        </div>
      </Card>

      <Card>
        <TagEditor tags={tags} onChange={setTags} />
      </Card>

      <div className="pt-2">
        <Button onClick={handlePublish} disabled={loading}>
          <CheckCircle className="w-4 h-4 mr-1.5" />
          <span>{loading ? 'Publishing...' : 'Publish Listing Now'}</span>
        </Button>
      </div>
    </div>
  );
}
