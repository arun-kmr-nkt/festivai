'use client';

import { useState, useEffect, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { Save, Loader2, Upload, X, Palette, Phone, Globe, Instagram, Facebook } from 'lucide-react';
import toast from 'react-hot-toast';
import { compressImage } from '@/lib/utils';
import { FONTS } from '@/lib/constants';

interface BrandKitForm {
  businessName: string;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  logoUrl: string;
  fontHeading: string;
  fontBody: string;
  phone: string;
  email: string;
  address: string;
  website: string;
  instagramHandle: string;
  facebookHandle: string;
  whatsappNumber: string;
}

const DEFAULT_FORM: BrandKitForm = {
  businessName: '', tagline: '', primaryColor: '#FF6B35', secondaryColor: '#FFD700',
  accentColor: '#C0392B', logoUrl: '', fontHeading: 'Poppins', fontBody: 'Open Sans',
  phone: '', email: '', address: '', website: '', instagramHandle: '', facebookHandle: '', whatsappNumber: '',
};

export default function BrandKitPage() {
  const [form, setForm] = useState<BrandKitForm>(DEFAULT_FORM);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetch('/api/brand-kit')
      .then((r) => r.json())
      .then(({ brandKit }) => {
        if (brandKit) {
          setForm({
            businessName: brandKit.business_name || '',
            tagline: brandKit.tagline || '',
            primaryColor: brandKit.primary_color || '#FF6B35',
            secondaryColor: brandKit.secondary_color || '#FFD700',
            accentColor: brandKit.accent_color || '#C0392B',
            logoUrl: brandKit.logo_url || '',
            fontHeading: brandKit.font_heading || 'Poppins',
            fontBody: brandKit.font_body || 'Open Sans',
            phone: brandKit.phone || '',
            email: brandKit.email || '',
            address: brandKit.address || '',
            website: brandKit.website || '',
            instagramHandle: brandKit.instagram_handle || '',
            facebookHandle: brandKit.facebook_handle || '',
            whatsappNumber: brandKit.whatsapp_number || '',
          });
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const onDropLogo = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;
    setUploading(true);
    try {
      const compressed = await compressImage(file, 300);
      const formData = new FormData();
      formData.append('file', compressed);
      formData.append('bucket', 'logos');
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const { url } = await res.json();
      if (url) setForm((f) => ({ ...f, logoUrl: url }));
      toast.success('Logo uploaded!');
    } catch {
      toast.error('Upload failed');
    } finally {
      setUploading(false);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: onDropLogo,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.svg', '.webp'] },
    maxFiles: 1,
  });

  async function handleSave() {
    setSaving(true);
    try {
      const res = await fetch('/api/brand-kit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Save failed');
      toast.success('Brand kit saved! 🎨');
    } catch {
      toast.error('Failed to save brand kit');
    } finally {
      setSaving(false);
    }
  }

  const field = (key: keyof BrandKitForm, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-saffron-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">Brand Kit</h1>
          <p className="text-white/40 text-sm mt-1">Save your brand identity for instant use in creatives</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-saffron-500 to-yellow-500 text-white font-semibold rounded-xl disabled:opacity-60 hover:shadow-lg hover:shadow-saffron-500/25 transition-all"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Brand Kit
        </button>
      </div>

      {/* Logo */}
      <Section title="Logo" icon="🏷️">
        <div className="flex gap-4 items-start">
          {form.logoUrl ? (
            <div className="relative w-24 h-24 rounded-xl overflow-hidden border border-white/10 bg-white/5 flex-shrink-0">
              <img src={form.logoUrl} alt="Logo" className="w-full h-full object-contain p-2" />
              <button
                onClick={() => field('logoUrl', '')}
                className="absolute top-1 right-1 p-1 bg-black/60 rounded-full text-white"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <div
              {...getRootProps()}
              className={`w-24 h-24 rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all flex-shrink-0 ${
                isDragActive ? 'border-saffron-500 bg-saffron-500/10' : 'border-white/20 hover:border-white/30'
              }`}
            >
              <input {...getInputProps()} />
              {uploading ? <Loader2 className="w-5 h-5 text-white/30 animate-spin" /> : <Upload className="w-5 h-5 text-white/30" />}
              <span className="text-white/30 text-xs mt-1">Logo</span>
            </div>
          )}
          <div className="flex-1 space-y-3">
            <Input label="Business Name *" value={form.businessName} onChange={(v) => field('businessName', v)} placeholder="Your business name" />
            <Input label="Tagline" value={form.tagline} onChange={(v) => field('tagline', v)} placeholder="Your catchy tagline" />
          </div>
        </div>
      </Section>

      {/* Colors */}
      <Section title="Brand Colors" icon="🎨">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Primary Color', key: 'primaryColor' as const },
            { label: 'Secondary Color', key: 'secondaryColor' as const },
            { label: 'Accent Color', key: 'accentColor' as const },
          ].map((c) => (
            <div key={c.key}>
              <label className="text-white/60 text-xs mb-2 block">{c.label}</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={form[c.key]}
                  onChange={(e) => field(c.key, e.target.value)}
                  className="w-10 h-10 rounded-lg cursor-pointer border-0 p-0.5 bg-transparent"
                />
                <input
                  type="text"
                  value={form[c.key]}
                  onChange={(e) => field(c.key, e.target.value)}
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-saffron-500/50"
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 p-4 rounded-xl flex items-center gap-4">
          <span className="text-white/40 text-sm">Preview:</span>
          <div className="flex gap-2">
            {[form.primaryColor, form.secondaryColor, form.accentColor].map((c, i) => (
              <div key={i} className="w-10 h-10 rounded-lg shadow-lg" style={{ background: c }} />
            ))}
          </div>
        </div>
      </Section>

      {/* Fonts */}
      <Section title="Typography" icon="✍️">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select label="Heading Font" value={form.fontHeading} onChange={(v) => field('fontHeading', v)} options={FONTS} />
          <Select label="Body Font" value={form.fontBody} onChange={(v) => field('fontBody', v)} options={FONTS} />
        </div>
      </Section>

      {/* Contact */}
      <Section title="Contact Details" icon="📞">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Phone" value={form.phone} onChange={(v) => field('phone', v)} placeholder="+91 98765 43210" icon={<Phone className="w-4 h-4" />} />
          <Input label="Email" value={form.email} onChange={(v) => field('email', v)} placeholder="contact@business.com" />
          <Input label="Website" value={form.website} onChange={(v) => field('website', v)} placeholder="www.yourbusiness.com" icon={<Globe className="w-4 h-4" />} />
          <Input label="Address" value={form.address} onChange={(v) => field('address', v)} placeholder="City, State" />
          <Input label="Instagram" value={form.instagramHandle} onChange={(v) => field('instagramHandle', v)} placeholder="@yourbusiness" icon={<Instagram className="w-4 h-4" />} />
          <Input label="Facebook" value={form.facebookHandle} onChange={(v) => field('facebookHandle', v)} placeholder="fb.com/yourbusiness" icon={<Facebook className="w-4 h-4" />} />
          <Input label="WhatsApp" value={form.whatsappNumber} onChange={(v) => field('whatsappNumber', v)} placeholder="+91 98765 43210" />
        </div>
      </Section>
    </div>
  );
}

function Section({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 rounded-2xl bg-white/5 border border-white/10"
    >
      <h3 className="font-display font-semibold text-white mb-5 flex items-center gap-2">
        <span>{icon}</span> {title}
      </h3>
      {children}
    </motion.div>
  );
}

function Input({ label, value, onChange, placeholder, icon }: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; icon?: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-white/60 text-xs mb-1.5 block">{label}</label>
      <div className="relative">
        {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30">{icon}</span>}
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full bg-white/5 border border-white/10 focus:border-saffron-500/40 rounded-xl py-2.5 ${icon ? 'pl-9' : 'pl-4'} pr-4 text-white placeholder-white/25 outline-none text-sm`}
        />
      </div>
    </div>
  );
}

function Select({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void; options: string[];
}) {
  return (
    <div>
      <label className="text-white/60 text-xs mb-1.5 block">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-white/5 border border-white/10 focus:border-saffron-500/40 rounded-xl py-2.5 px-4 text-white outline-none text-sm appearance-none"
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-[#1a1a2e]">{o}</option>
        ))}
      </select>
    </div>
  );
}
