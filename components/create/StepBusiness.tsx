'use client';

import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Upload, X } from 'lucide-react';
import { useCreateStore } from '@/store/useCreateStore';
import { INDUSTRIES } from '@/lib/constants';
import type { Industry } from '@/types';
import { compressImage } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function StepBusiness() {
  const {
    selectedIndustry, businessName, logoUrl,
    setIndustry, setBusinessName, setLogoUrl, setLogoFile,
    nextStep, prevStep,
  } = useCreateStore();

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;
    try {
      const compressed = await compressImage(file, 300);
      setLogoFile(compressed);
      const reader = new FileReader();
      reader.onload = (e) => setLogoUrl(e.target?.result as string);
      reader.readAsDataURL(compressed);
    } catch {
      toast.error('Failed to process image');
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.svg', '.webp'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024,
  });

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="font-display font-bold text-3xl text-white mb-2">Your Business Details</h2>
        <p className="text-white/50">Tell us about your business to personalize the creative</p>
      </div>

      {/* Business name */}
      <div>
        <label className="text-white/70 text-sm font-medium mb-2 block">Business Name *</label>
        <input
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
          placeholder="e.g. Sharma Medical Store, Priya Coaching Classes"
          className="w-full bg-white/5 border border-white/10 focus:border-saffron-500/50 rounded-xl py-3 px-4 text-white placeholder-white/30 outline-none"
        />
      </div>

      {/* Industry selection */}
      <div>
        <label className="text-white/70 text-sm font-medium mb-3 block">Business Type *</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {INDUSTRIES.map((industry, i) => {
            const isSelected = selectedIndustry?.id === industry.id;
            return (
              <motion.button
                key={industry.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => setIndustry(industry)}
                className={`p-3 rounded-xl border text-center transition-all ${
                  isSelected
                    ? 'bg-saffron-500/20 border-saffron-500/60'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                <span className="text-2xl block mb-1">{industry.icon}</span>
                <p className="text-white/80 text-xs font-medium leading-tight">{industry.name}</p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Logo upload */}
      <div>
        <label className="text-white/70 text-sm font-medium mb-2 block">Business Logo (Optional)</label>
        {logoUrl ? (
          <div className="relative w-32 h-32 rounded-xl overflow-hidden border border-white/10">
            <img src={logoUrl} alt="Logo" className="w-full h-full object-contain bg-white/5" />
            <button
              onClick={() => { setLogoUrl(null); setLogoFile(null); }}
              className="absolute top-1 right-1 p-1 bg-black/60 rounded-full text-white hover:bg-black/80"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <div
            {...getRootProps()}
            className={`w-full border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
              isDragActive
                ? 'border-saffron-500 bg-saffron-500/10'
                : 'border-white/20 hover:border-white/30 hover:bg-white/3'
            }`}
          >
            <input {...getInputProps()} />
            <Upload className="w-8 h-8 text-white/30 mx-auto mb-2" />
            <p className="text-white/50 text-sm">
              {isDragActive ? 'Drop logo here' : 'Drag & drop logo or click to upload'}
            </p>
            <p className="text-white/30 text-xs mt-1">PNG, JPG, SVG — max 5MB</p>
          </div>
        )}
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
          disabled={!businessName.trim() || !selectedIndustry}
          className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-saffron-500 to-yellow-500 text-white font-semibold rounded-xl disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-saffron-500/25 transition-all"
        >
          Next: Message & Style <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
