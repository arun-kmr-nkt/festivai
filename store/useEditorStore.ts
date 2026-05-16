import { create } from 'zustand';

interface EditorState {
  canvas: unknown | null;
  selectedObjects: unknown[];
  canUndo: boolean;
  canRedo: boolean;
  zoom: number;
  activePanel: 'text' | 'images' | 'shapes' | 'background' | 'layers' | null;
  isSaving: boolean;
  lastSaved: Date | null;

  setCanvas: (canvas: unknown) => void;
  setSelectedObjects: (objects: unknown[]) => void;
  setCanUndo: (can: boolean) => void;
  setCanRedo: (can: boolean) => void;
  setZoom: (zoom: number) => void;
  setActivePanel: (panel: EditorState['activePanel']) => void;
  setIsSaving: (saving: boolean) => void;
  setLastSaved: (date: Date | null) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  canvas: null,
  selectedObjects: [],
  canUndo: false,
  canRedo: false,
  zoom: 1,
  activePanel: null,
  isSaving: false,
  lastSaved: null,

  setCanvas: (canvas) => set({ canvas }),
  setSelectedObjects: (selectedObjects) => set({ selectedObjects }),
  setCanUndo: (canUndo) => set({ canUndo }),
  setCanRedo: (canRedo) => set({ canRedo }),
  setZoom: (zoom) => set({ zoom }),
  setActivePanel: (activePanel) => set({ activePanel }),
  setIsSaving: (isSaving) => set({ isSaving }),
  setLastSaved: (lastSaved) => set({ lastSaved }),
}));
