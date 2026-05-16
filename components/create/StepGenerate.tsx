'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sparkles, RefreshCw, Edit3, ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import { useCreateStore } from '@/store/useCreateStore';
import { useAuthStore } from '@/store/useAuthStore';
import toast from 'react-hot-toast';

const LOADING_MESSAGES = [
  'Analyzing your festival... 🎪',
  'Crafting the perfect headline... ✍️',
  'Generating AI background... 🎨',
  'Adding festive touches... ✨',
  'Almost ready... 🚀',
];

export default function StepGenerate() {
  const router = useRouter();
  const { buildRequest, generatedContent, backgroundImageUrl, isGenerating, generationError,
    setGenerating, setGeneratedContent, setBackgroundImageUrl, setGenerationError, prevStep,
    selectedFestival, selectedIndustry, businessName, canvasSize,
  } = useCreateStore();
  const { incrementGenerations } = useAuthStore();
  const [msgIdx, setMsgIdx] = useState(0);
  const [savedProjectId, setSavedProjectId] = useState<string | null>(null);

  useEffect(() => {
    if (!generatedContent) generateCreative();
  }, []);

  useEffect(() => {
    if (!isGenerating) return;
    const iv = setInterval(() => setMsgIdx((i) => (i + 1) % LOADING_MESSAGES.length), 1500);
    return () => clearInterval(iv);
  }, [isGenerating]);

  async function generateCreative() {
    setGenerating(true);
    setGenerationError(null);

    try {
      const request = buildRequest();
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Generation failed');
      }

      setGeneratedContent(data.content);
      setBackgroundImageUrl(data.content.backgroundImageUrl);
      incrementGenerations();
      toast.success('Creative generated! 🎉');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Generation failed';
      setGenerationError(msg);
      toast.error(msg);
    } finally {
      setGenerating(false);
    }
  }

  async function openInEditor() {
    if (!generatedContent) return;
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: `${selectedFestival?.name} — ${businessName}`,
          canvasData: JSON.stringify({ generatedContent, backgroundImageUrl, canvasSize }),
          width: canvasSize.width,
          height: canvasSize.height,
          festival: selectedFestival?.id,
          industry: selectedIndustry?.id,
        }),
      });
      const data = await res.json();
      if (data.project) {
        router.push(`/editor/${data.project.id}`);
      }
    } catch {
      toast.error('Failed to open editor');
    }
  }

  if (isGenerating) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <div className="relative mb-8">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-saffron-500/20 to-yellow-500/10 border border-saffron-500/30 flex items-center justify-center">
            <Sparkles className="w-10 h-10 text-saffron-400 animate-pulse" />
          </div>
          <div className="absolute inset-0 rounded-2xl animate-ping bg-saffron-500/10" />
        </div>
        <h3 className="font-display font-bold text-2xl text-white mb-3">AI is Creating Your Creative</h3>
        <motion.p
          key={msgIdx}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-white/50 text-lg"
        >
          {LOADING_MESSAGES[msgIdx]}
        </motion.p>
      </div>
    );
  }

  if (generationError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <AlertCircle className="w-16 h-16 text-red-400 mb-4" />
        <h3 className="font-display font-bold text-2xl text-white mb-2">Generation Failed</h3>
        <p className="text-white/50 mb-6">{generationError}</p>
        <div className="flex gap-3">
          <button onClick={prevStep} className="px-5 py-2.5 bg-white/10 text-white rounded-xl">
            <ArrowLeft className="inline w-4 h-4 mr-1" /> Back
          </button>
          <button onClick={generateCreative} className="px-5 py-2.5 bg-gradient-to-r from-saffron-500 to-yellow-500 text-white font-semibold rounded-xl">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!generatedContent) return null;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="font-display font-bold text-3xl text-white mb-2">Your Creative is Ready! 🎉</h2>
        <p className="text-white/50">AI has generated your festival creative. Edit it in the visual editor.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Preview */}
        <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10">
          {backgroundImageUrl && (
            <img
              src={backgroundImageUrl}
              alt="Background"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
            <h3 className="font-display font-black text-2xl text-white leading-tight mb-2 drop-shadow-lg">
              {generatedContent.headline}
            </h3>
            {generatedContent.subheadline && (
              <p className="text-white/80 text-sm mb-4 drop-shadow">{generatedContent.subheadline}</p>
            )}
            <button className="px-6 py-2 bg-gradient-to-r from-saffron-500 to-yellow-500 text-white text-sm font-bold rounded-xl shadow-lg">
              {generatedContent.ctaText}
            </button>
          </div>
        </div>

        {/* Generated content */}
        <div className="space-y-4">
          {[
            { label: 'Headline', value: generatedContent.headline },
            { label: 'Subheadline', value: generatedContent.subheadline },
            { label: 'Body Text', value: generatedContent.bodyText },
            { label: 'CTA', value: generatedContent.ctaText },
          ].filter((item) => item.value).map((item) => (
            <div key={item.label} className="p-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-saffron-400 text-xs font-semibold uppercase tracking-wider mb-1">{item.label}</p>
              <p className="text-white text-sm">{item.value}</p>
            </div>
          ))}

          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="text-saffron-400 text-xs font-semibold uppercase tracking-wider mb-2">Hashtags</p>
            <div className="flex flex-wrap gap-1.5">
              {generatedContent.hashtags.map((tag) => (
                <span key={tag} className="px-2 py-1 bg-saffron-500/10 text-saffron-400 text-xs rounded-lg border border-saffron-500/20">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3 justify-center sm:justify-end">
        <button
          onClick={generateCreative}
          className="flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/10 text-white/70 rounded-xl hover:bg-white/10 transition-colors"
        >
          <RefreshCw className="w-4 h-4" /> Regenerate
        </button>
        <button
          onClick={openInEditor}
          className="flex items-center gap-2 px-8 py-2.5 bg-gradient-to-r from-saffron-500 to-yellow-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-saffron-500/25 transition-all"
        >
          <Edit3 className="w-4 h-4" /> Open in Editor
        </button>
      </div>
    </div>
  );
}
