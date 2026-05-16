'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Undo2, Redo2, Save, Download, ChevronLeft, Loader2, Check } from 'lucide-react';
import { useEditorStore } from '@/store/useEditorStore';
import { exportCanvas } from '@/services/export/exportService';
import type { ExportFormat } from '@/types';
import toast from 'react-hot-toast';

interface Props {
  projectId: string;
  title: string;
  onUndo: () => void;
  onRedo: () => void;
  onSave: () => void;
  fabricCanvas: unknown;
}

export default function EditorTopBar({ title, onUndo, onRedo, onSave, fabricCanvas }: Props) {
  const { canUndo, canRedo, isSaving, lastSaved } = useEditorStore();
  const [showExportMenu, setShowExportMenu] = useState(false);

  const formats: { label: string; format: ExportFormat; desc: string }[] = [
    { label: 'PNG', format: 'png', desc: 'Best quality, transparent support' },
    { label: 'JPG', format: 'jpg', desc: 'Smaller file size' },
    { label: 'PDF', format: 'pdf', desc: 'Print-ready format' },
  ];

  async function handleExport(format: ExportFormat) {
    if (!fabricCanvas) return;
    setShowExportMenu(false);
    try {
      await exportCanvas(fabricCanvas, format, `festivai-design-${Date.now()}`);
      toast.success(`Downloaded as ${format.toUpperCase()}!`);
    } catch {
      toast.error('Export failed');
    }
  }

  return (
    <div className="flex items-center justify-between px-4 py-2.5 bg-[#0d0d1a] border-b border-white/10 z-20 flex-shrink-0">
      {/* Left */}
      <div className="flex items-center gap-3">
        <Link href="/dashboard" className="flex items-center gap-1 text-white/50 hover:text-white/80 text-sm transition-colors">
          <ChevronLeft className="w-4 h-4" /> Dashboard
        </Link>
        <div className="w-px h-4 bg-white/10" />
        <span className="text-white text-sm font-medium truncate max-w-[200px]">{title}</span>
      </div>

      {/* Center — undo/redo */}
      <div className="flex items-center gap-1">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
          className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <Undo2 className="w-4 h-4" />
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl+Y)"
          className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <Redo2 className="w-4 h-4" />
        </button>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {lastSaved && (
          <span className="hidden sm:flex items-center gap-1 text-white/30 text-xs">
            <Check className="w-3 h-3" /> Saved
          </span>
        )}
        <button
          onClick={onSave}
          disabled={isSaving}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 border border-white/10 text-white/70 text-sm rounded-lg hover:bg-white/15 transition-colors disabled:opacity-50"
        >
          {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span className="hidden sm:inline">Save</span>
        </button>

        <div className="relative">
          <button
            onClick={() => setShowExportMenu(!showExportMenu)}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-saffron-500 to-yellow-500 text-white text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-saffron-500/25 transition-all"
          >
            <Download className="w-4 h-4" /> Export
          </button>

          {showExportMenu && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-[#1a1a2e] border border-white/10 rounded-xl shadow-xl overflow-hidden z-50">
              {formats.map((f) => (
                <button
                  key={f.format}
                  onClick={() => handleExport(f.format)}
                  className="w-full flex items-start gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left"
                >
                  <span className="font-bold text-saffron-400 text-sm mt-0.5 w-8">{f.label}</span>
                  <span className="text-white/50 text-xs">{f.desc}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {showExportMenu && (
          <div className="fixed inset-0 z-40" onClick={() => setShowExportMenu(false)} />
        )}
      </div>
    </div>
  );
}
