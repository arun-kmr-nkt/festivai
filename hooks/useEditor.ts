'use client';

import { useEditorStore } from '@/store/useEditorStore';

export function useEditor() {
  const store = useEditorStore();

  function addTextToCanvas(text: string, styles?: Record<string, unknown>) {
    const fc = store.canvas as { add: (o: unknown) => void; renderAll: () => void } | null;
    if (!fc) return;

    import('fabric').then(({ Textbox }) => {
      const t = new Textbox(text, {
        left: 100, top: 100, fontSize: 32,
        fontFamily: 'Poppins', fill: '#FFFFFF',
        width: 300, ...styles,
      });
      fc.add(t);
      fc.renderAll();
    });
  }

  function deleteSelected() {
    const fc = store.canvas as {
      getActiveObject: () => unknown;
      getActiveObjects: () => unknown[];
      remove: (o: unknown) => void;
      discardActiveObject: () => void;
      renderAll: () => void;
    } | null;
    if (!fc) return;

    const objects = fc.getActiveObjects();
    objects.forEach((obj) => fc.remove(obj));
    fc.discardActiveObject();
    fc.renderAll();
  }

  function duplicateSelected() {
    const fc = store.canvas as {
      getActiveObject: () => unknown;
      add: (o: unknown) => void;
      setActiveObject: (o: unknown) => void;
      renderAll: () => void;
    } | null;
    if (!fc) return;

    const active = fc.getActiveObject() as { clone: (cb: (cloned: unknown) => void) => void; left: number; top: number } | null;
    if (!active) return;

    active.clone((cloned: unknown) => {
      const c = cloned as { set: (opts: unknown) => void };
      c.set({ left: active.left + 20, top: active.top + 20 });
      fc.add(cloned);
      fc.setActiveObject(cloned);
      fc.renderAll();
    });
  }

  return { ...store, addTextToCanvas, deleteSelected, duplicateSelected };
}
