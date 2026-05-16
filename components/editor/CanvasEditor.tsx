'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import EditorSidebar from './EditorSidebar';
import EditorTopBar from './EditorTopBar';
import { useEditorStore } from '@/store/useEditorStore';
import { canvasToDataURL } from '@/services/export/exportService';

interface Props { projectId: string }

// Use any for Fabric canvas to avoid complex generic typing with dynamic imports
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type FabricCanvas = any;

export default function CanvasEditor({ projectId }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricRef = useRef<FabricCanvas>(null);
  const historyRef = useRef<string[]>([]);
  const historyIdxRef = useRef(-1);
  const router = useRouter();

  const { setCanvas, setCanUndo, setCanRedo, setSelectedObjects, setIsSaving, setLastSaved } = useEditorStore();
  const [project, setProject] = useState<{ title: string; canvasData: string; width: number; height: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [canvasWidth, setCanvasWidth] = useState(1080);
  const [canvasHeight, setCanvasHeight] = useState(1080);

  useEffect(() => {
    fetch(`/api/projects/${projectId}`)
      .then((r) => r.json())
      .then(({ project: p }) => {
        if (p) {
          setProject({ title: p.title, canvasData: p.canvas_data, width: p.width, height: p.height });
          setCanvasWidth(p.width);
          setCanvasHeight(p.height);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [projectId]);

  useEffect(() => {
    if (loading || !canvasRef.current || !project) return;

    async function initFabric() {
      const fabric = await import('fabric');
      const { Canvas, Textbox, FabricImage, Rect } = fabric;

      const container = canvasRef.current!.parentElement!;
      const scale = Math.min(container.offsetWidth / canvasWidth, container.offsetHeight / canvasHeight, 1);
      const displayW = Math.floor(canvasWidth * scale);
      const displayH = Math.floor(canvasHeight * scale);

      const fc = new Canvas(canvasRef.current!, {
        width: displayW,
        height: displayH,
        backgroundColor: '#ffffff',
        preserveObjectStacking: true,
      });

      fc.setZoom(scale);

      fabricRef.current = fc;
      setCanvas(fc);

      try {
        const savedData = JSON.parse(project!.canvasData || '{}');

        if (savedData.objects) {
          await fc.loadFromJSON(savedData);
          fc.renderAll();
        } else if (savedData.generatedContent) {
          await buildFromGeneratedContent(fc, savedData, FabricImage, Textbox, Rect, scale, canvasWidth, canvasHeight);
        } else {
          const t = new Textbox('Click to edit your design', {
            left: displayW * 0.1, top: displayH * 0.4, width: displayW * 0.8,
            fontSize: 32, fontFamily: 'Poppins', fill: '#333333', textAlign: 'center',
          });
          fc.add(t);
          fc.renderAll();
        }
      } catch {
        const t = new Textbox('Your design goes here', {
          left: 100, top: 200, fontSize: 32, fontFamily: 'Poppins', fill: '#333333',
        });
        fc.add(t);
        fc.renderAll();
      }

      snapshotHistory(fc);

      fc.on('object:modified', () => snapshotHistory(fc));
      fc.on('object:added', () => snapshotHistory(fc));
      fc.on('object:removed', () => snapshotHistory(fc));
      fc.on('selection:created', (e: { selected?: unknown[] }) => setSelectedObjects(e?.selected ?? []));
      fc.on('selection:updated', (e: { selected?: unknown[] }) => setSelectedObjects(e?.selected ?? []));
      fc.on('selection:cleared', () => setSelectedObjects([]));
    }

    initFabric();

    return () => {
      if (fabricRef.current) {
        fabricRef.current.dispose();
        fabricRef.current = null;
      }
    };
  }, [loading, project]);

  async function buildFromGeneratedContent(
    fc: FabricCanvas,
    data: { generatedContent?: Record<string, unknown>; backgroundImageUrl?: string },
    FabricImage: FabricCanvas,
    Textbox: FabricCanvas,
    Rect: FabricCanvas,
    scale: number,
    w: number,
    h: number,
  ) {
    const { generatedContent, backgroundImageUrl } = data;

    const bgUrl = backgroundImageUrl || (generatedContent?.backgroundImageUrl as string | undefined);
    if (bgUrl) {
      try {
        const img = await FabricImage.fromURL(bgUrl, { crossOrigin: 'anonymous' });
        img.scaleToWidth(w);
        img.scaleToHeight(h);
        img.set({ left: 0, top: 0, selectable: false, evented: false });
        fc.add(img);
        fc.sendToBack(img);
      } catch { /* skip background if load fails */ }
    }

    const overlay = new Rect({ left: 0, top: 0, width: w, height: h, fill: 'rgba(0,0,0,0.45)', selectable: false, evented: false });
    fc.add(overlay);

    const colors = (generatedContent?.suggestedColors as string[] | undefined) ?? ['#FF6B35', '#FFD700'];

    if (generatedContent?.headline) {
      fc.add(new Textbox(generatedContent.headline as string, {
        left: w * 0.1, top: h * 0.3, width: w * 0.8,
        fontSize: Math.max(36, w * 0.05), fontFamily: 'Poppins', fontWeight: 'bold',
        fill: '#FFFFFF', textAlign: 'center',
      }));
    }

    if (generatedContent?.subheadline) {
      fc.add(new Textbox(generatedContent.subheadline as string, {
        left: w * 0.1, top: h * 0.5, width: w * 0.8,
        fontSize: Math.max(20, w * 0.025), fontFamily: 'Poppins', fill: colors[1] ?? '#FFD700', textAlign: 'center',
      }));
    }

    if (generatedContent?.ctaText) {
      const btnW = Math.min(w * 0.4, 300);
      const btnH = Math.max(50, h * 0.06);
      fc.add(new Rect({ left: (w - btnW) / 2, top: h * 0.65, width: btnW, height: btnH, rx: 12, ry: 12, fill: colors[0] ?? '#FF6B35' }));
      fc.add(new Textbox(generatedContent.ctaText as string, {
        left: (w - btnW) / 2, top: h * 0.65, width: btnW, height: btnH,
        fontSize: Math.max(16, w * 0.02), fontFamily: 'Poppins', fontWeight: 'bold',
        fill: '#FFFFFF', textAlign: 'center',
      }));
    }

    fc.renderAll();
  }

  function snapshotHistory(fc: FabricCanvas) {
    const json = JSON.stringify(fc.toJSON());
    historyIdxRef.current++;
    historyRef.current = historyRef.current.slice(0, historyIdxRef.current);
    historyRef.current.push(json);
    setCanUndo(historyIdxRef.current > 0);
    setCanRedo(false);
  }

  const undo = useCallback(async () => {
    if (!fabricRef.current || historyIdxRef.current <= 0) return;
    historyIdxRef.current--;
    await fabricRef.current.loadFromJSON(JSON.parse(historyRef.current[historyIdxRef.current]));
    fabricRef.current.renderAll();
    setCanUndo(historyIdxRef.current > 0);
    setCanRedo(true);
  }, []);

  const redo = useCallback(async () => {
    if (!fabricRef.current || historyIdxRef.current >= historyRef.current.length - 1) return;
    historyIdxRef.current++;
    await fabricRef.current.loadFromJSON(JSON.parse(historyRef.current[historyIdxRef.current]));
    fabricRef.current.renderAll();
    setCanUndo(historyIdxRef.current > 0);
    setCanRedo(historyIdxRef.current < historyRef.current.length - 1);
  }, []);

  const saveProject = useCallback(async () => {
    if (!fabricRef.current) return;
    setIsSaving(true);
    try {
      const canvasData = JSON.stringify(fabricRef.current.toJSON());
      const thumbnail = await canvasToDataURL(fabricRef.current);
      await fetch(`/api/projects/${projectId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ canvasData, thumbnail }),
      });
      setLastSaved(new Date());
      toast.success('Saved!');
    } catch {
      toast.error('Save failed');
    } finally {
      setIsSaving(false);
    }
  }, [projectId]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); undo(); }
      if ((e.ctrlKey || e.metaKey) && e.key === 'y') { e.preventDefault(); redo(); }
      if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); saveProject(); }
      if ((e.key === 'Delete' || e.key === 'Backspace') && fabricRef.current) {
        const active = fabricRef.current.getActiveObject();
        if (active && active.type !== 'textbox') {
          fabricRef.current.remove(active);
          fabricRef.current.discardActiveObject();
          fabricRef.current.renderAll();
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [undo, redo, saveProject]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[80vh]">
        <div className="text-center">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-saffron-500 to-yellow-400 flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-2xl">✨</span>
          </div>
          <p className="text-white/50">Loading editor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] -m-4 sm:-m-6 lg:-m-8 overflow-hidden bg-[#0a0a1a]">
      <EditorTopBar
        projectId={projectId}
        title={project?.title ?? 'Untitled'}
        onUndo={undo}
        onRedo={redo}
        onSave={saveProject}
        fabricCanvas={fabricRef.current}
      />

      <div className="flex flex-1 overflow-hidden">
        <EditorSidebar fabricCanvas={fabricRef.current} />

        <div className="flex-1 flex items-center justify-center bg-[#111118] overflow-auto p-4">
          <div className="shadow-2xl shadow-black/50 rounded-lg overflow-hidden">
            <canvas ref={canvasRef} />
          </div>
        </div>
      </div>
    </div>
  );
}
