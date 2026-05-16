'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Type, ImageIcon, Square, Layers, Palette, Upload } from 'lucide-react';
import { compressImage } from '@/lib/utils';
import toast from 'react-hot-toast';

interface Props { fabricCanvas: unknown }

const PANEL_TABS = [
  { id: 'text', icon: Type, label: 'Text' },
  { id: 'images', icon: ImageIcon, label: 'Images' },
  { id: 'shapes', icon: Square, label: 'Shapes' },
  { id: 'background', icon: Palette, label: 'Background' },
];

const TEXT_STYLES = [
  { label: 'Heading', fontSize: 48, fontWeight: 'bold', fontFamily: 'Poppins' },
  { label: 'Subheading', fontSize: 32, fontWeight: '600', fontFamily: 'Poppins' },
  { label: 'Body Text', fontSize: 20, fontWeight: 'normal', fontFamily: 'Open Sans' },
  { label: 'Caption', fontSize: 14, fontWeight: 'normal', fontFamily: 'Inter' },
];

const SHAPES = [
  { label: 'Rectangle', type: 'rect' },
  { label: 'Circle', type: 'circle' },
  { label: 'Triangle', type: 'triangle' },
  { label: 'Line', type: 'line' },
];

const BG_COLORS = [
  '#FF6B35', '#FFD700', '#C0392B', '#6C3483', '#1E8449',
  '#2E86AB', '#000000', '#FFFFFF', '#1a1a2e', '#0a3d62',
  '#833471', '#006266', '#f9ca24', '#6ab04c', '#eb4d4b',
];

export default function EditorSidebar({ fabricCanvas }: Props) {
  const [activeTab, setActiveTab] = useState<string>('text');

  function addText(style: typeof TEXT_STYLES[0]) {
    if (!fabricCanvas) return;
    import('fabric').then(({ Textbox }) => {
      const t = new Textbox('Click to edit text', {
        left: 100, top: 100,
        fontSize: style.fontSize,
        fontWeight: style.fontWeight as string,
        fontFamily: style.fontFamily,
        fill: '#FFFFFF',
        width: 300,
      });
      (fabricCanvas as { add: (o: unknown) => void; setActiveObject: (o: unknown) => void; renderAll: () => void }).add(t);
      (fabricCanvas as { setActiveObject: (o: unknown) => void }).setActiveObject(t);
      (fabricCanvas as { renderAll: () => void }).renderAll();
      t.enterEditing?.();
    });
  }

  function addShape(type: string) {
    if (!fabricCanvas) return;
    import('fabric').then(({ Rect, Circle, Triangle, Line }) => {
      const common = { left: 150, top: 150, fill: '#FF6B35', stroke: 'transparent', strokeWidth: 0 };
      let shape: unknown;
      if (type === 'rect') shape = new Rect({ ...common, width: 200, height: 100, rx: 8, ry: 8 });
      else if (type === 'circle') shape = new Circle({ ...common, radius: 60 });
      else if (type === 'triangle') shape = new Triangle({ ...common, width: 120, height: 120 });
      else shape = new Line([50, 100, 300, 100], { stroke: '#FF6B35', strokeWidth: 3, left: 100, top: 200 });
      (fabricCanvas as { add: (o: unknown) => void; setActiveObject: (o: unknown) => void; renderAll: () => void }).add(shape);
      (fabricCanvas as { setActiveObject: (o: unknown) => void }).setActiveObject(shape);
      (fabricCanvas as { renderAll: () => void }).renderAll();
    });
  }

  function setBackground(color: string) {
    if (!fabricCanvas) return;
    (fabricCanvas as { set: (key: string, value: unknown) => void; renderAll: () => void }).set('backgroundColor', color);
    (fabricCanvas as { renderAll: () => void }).renderAll();
  }

  const onDropImage = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file || !fabricCanvas) return;
    try {
      const compressed = await compressImage(file, 1000);
      const reader = new FileReader();
      reader.onload = async (e) => {
        const { FabricImage } = await import('fabric');
        const img = await FabricImage.fromURL(e.target!.result as string);
        const fc = fabricCanvas as { getWidth: () => number; getHeight: () => number; add: (o: unknown) => void; setActiveObject: (o: unknown) => void; renderAll: () => void; getZoom: () => number };
        const maxW = fc.getWidth() / fc.getZoom() * 0.6;
        const imgObj = img as { scaleToWidth: (w: number) => void; set: (opts: unknown) => void };
        imgObj.scaleToWidth(maxW);
        imgObj.set({ left: 100, top: 100 });
        fc.add(img);
        fc.setActiveObject(img);
        fc.renderAll();
      };
      reader.readAsDataURL(compressed);
    } catch {
      toast.error('Failed to add image');
    }
  }, [fabricCanvas]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: onDropImage,
    accept: { 'image/*': [] },
    maxFiles: 1,
  });

  return (
    <aside className="w-14 sm:w-56 bg-[#0d0d1a] border-r border-white/10 flex flex-col flex-shrink-0">
      {/* Tab icons */}
      <div className="flex sm:flex-col border-b sm:border-b-0 sm:border-r-0 border-white/10">
        {PANEL_TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(activeTab === tab.id ? '' : tab.id)}
            title={tab.label}
            className={`flex flex-col items-center gap-1 p-3 text-xs transition-colors flex-1 sm:flex-none ${
              activeTab === tab.id
                ? 'bg-saffron-500/10 text-saffron-400 border-b-2 sm:border-b-0 sm:border-r-2 border-saffron-500'
                : 'text-white/40 hover:text-white/70 hover:bg-white/5'
            }`}
          >
            <tab.icon className="w-5 h-5" />
            <span className="hidden sm:block">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Panel content */}
      <div className="hidden sm:block flex-1 overflow-y-auto p-3 space-y-2">
        {activeTab === 'text' && (
          <div className="space-y-2">
            <p className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-3">Add Text</p>
            {TEXT_STYLES.map((style) => (
              <button
                key={style.label}
                onClick={() => addText(style)}
                className="w-full text-left px-3 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-colors"
              >
                <p className="text-white/80 text-sm font-medium">{style.label}</p>
                <p className="text-white/30 text-xs">{style.fontSize}px · {style.fontFamily}</p>
              </button>
            ))}
          </div>
        )}

        {activeTab === 'images' && (
          <div className="space-y-3">
            <p className="text-white/40 text-xs font-semibold uppercase tracking-wider">Upload Image</p>
            <div
              {...getRootProps()}
              className={`p-4 border-2 border-dashed rounded-xl text-center cursor-pointer transition-all ${
                isDragActive ? 'border-saffron-500 bg-saffron-500/10' : 'border-white/20 hover:border-white/30'
              }`}
            >
              <input {...getInputProps()} />
              <Upload className="w-6 h-6 text-white/30 mx-auto mb-2" />
              <p className="text-white/40 text-xs">Drop or click to upload</p>
            </div>
          </div>
        )}

        {activeTab === 'shapes' && (
          <div className="space-y-2">
            <p className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-3">Add Shape</p>
            {SHAPES.map((shape) => (
              <button
                key={shape.type}
                onClick={() => addShape(shape.type)}
                className="w-full text-left px-3 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 text-sm transition-colors"
              >
                {shape.label}
              </button>
            ))}
          </div>
        )}

        {activeTab === 'background' && (
          <div>
            <p className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-3">Background Color</p>
            <div className="grid grid-cols-5 gap-2">
              {BG_COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => setBackground(color)}
                  className="w-8 h-8 rounded-lg border-2 border-white/10 hover:border-white/40 hover:scale-110 transition-all"
                  style={{ background: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
