'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useCreateStore } from '@/store/useCreateStore';
import { TONES, LANGUAGES, CANVAS_SIZES } from '@/lib/constants';

export default function StepContent() {
  const {
    message, phone, address, tone, language, canvasSize,
    setMessage, setPhone, setAddress, setTone, setLanguage, setCanvasSize,
    nextStep, prevStep,
  } = useCreateStore();

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="font-display font-bold text-3xl text-white mb-2">Message & Style</h2>
        <p className="text-white/50">Customize the tone and add your contact details</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left column */}
        <div className="space-y-5">
          {/* Custom message */}
          <div>
            <label className="text-white/70 text-sm font-medium mb-2 block">
              Custom Message <span className="text-white/30">(optional)</span>
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. Get 50% off this Diwali! Limited time offer."
              rows={3}
              className="w-full bg-white/5 border border-white/10 focus:border-saffron-500/50 rounded-xl py-3 px-4 text-white placeholder-white/30 outline-none resize-none"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="text-white/70 text-sm font-medium mb-2 block">Phone Number</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full bg-white/5 border border-white/10 focus:border-saffron-500/50 rounded-xl py-3 px-4 text-white placeholder-white/30 outline-none"
            />
          </div>

          {/* Address */}
          <div>
            <label className="text-white/70 text-sm font-medium mb-2 block">Address</label>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="123 Main Street, City"
              className="w-full bg-white/5 border border-white/10 focus:border-saffron-500/50 rounded-xl py-3 px-4 text-white placeholder-white/30 outline-none"
            />
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          {/* Tone */}
          <div>
            <label className="text-white/70 text-sm font-medium mb-3 block">Tone of Voice</label>
            <div className="grid grid-cols-1 gap-2">
              {TONES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTone(t.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all ${
                    tone === t.id
                      ? 'bg-saffron-500/20 border-saffron-500/50 text-saffron-400'
                      : 'bg-white/5 border-white/10 text-white/60 hover:border-white/20'
                  }`}
                >
                  <span>{t.emoji}</span>
                  <span className="text-sm font-medium">{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Language */}
          <div>
            <label className="text-white/70 text-sm font-medium mb-3 block">Language</label>
            <div className="flex gap-2 flex-wrap">
              {LANGUAGES.map((l) => (
                <button
                  key={l.id}
                  onClick={() => setLanguage(l.id)}
                  className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
                    language === l.id
                      ? 'bg-saffron-500/20 border-saffron-500/50 text-saffron-400'
                      : 'bg-white/5 border-white/10 text-white/60 hover:border-white/20'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Canvas size */}
          <div>
            <label className="text-white/70 text-sm font-medium mb-3 block">Creative Size</label>
            <div className="grid grid-cols-2 gap-2">
              {CANVAS_SIZES.slice(0, 6).map((size) => (
                <button
                  key={size.id}
                  onClick={() => setCanvasSize(size)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-left transition-all ${
                    canvasSize.id === size.id
                      ? 'bg-saffron-500/20 border-saffron-500/50 text-saffron-400'
                      : 'bg-white/5 border-white/10 text-white/60 hover:border-white/20'
                  }`}
                >
                  <span className="text-base">{size.icon}</span>
                  <div>
                    <p className="text-xs font-medium">{size.label}</p>
                    <p className="text-xs opacity-60">{size.width}×{size.height}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={prevStep}
          className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 text-white/70 font-medium rounded-xl hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <button
          onClick={nextStep}
          className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-saffron-500 to-yellow-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-saffron-500/25 transition-all"
        >
          Generate Creative ✨ <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
