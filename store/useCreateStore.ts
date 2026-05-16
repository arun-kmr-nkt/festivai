import { create } from 'zustand';
import type { Festival, Industry, CanvasSize, GeneratedContent, GenerateRequest } from '@/types';
import { CANVAS_SIZES } from '@/lib/constants';

interface CreateState {
  // Step tracking
  currentStep: number;
  totalSteps: number;

  // Step 1 - Festival
  selectedFestival: Festival | null;

  // Step 2 - Business
  selectedIndustry: Industry | null;
  businessName: string;
  logoUrl: string | null;
  logoFile: File | null;

  // Step 3 - Content
  message: string;
  phone: string;
  address: string;
  tone: string;
  language: string;
  canvasSize: CanvasSize;

  // Step 4 - Generated
  generatedContent: GeneratedContent | null;
  backgroundImageUrl: string | null;
  isGenerating: boolean;
  generationError: string | null;

  // Actions
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setFestival: (festival: Festival) => void;
  setIndustry: (industry: Industry) => void;
  setBusinessName: (name: string) => void;
  setLogoUrl: (url: string | null) => void;
  setLogoFile: (file: File | null) => void;
  setMessage: (message: string) => void;
  setPhone: (phone: string) => void;
  setAddress: (address: string) => void;
  setTone: (tone: string) => void;
  setLanguage: (language: string) => void;
  setCanvasSize: (size: CanvasSize) => void;
  setGeneratedContent: (content: GeneratedContent | null) => void;
  setBackgroundImageUrl: (url: string | null) => void;
  setGenerating: (generating: boolean) => void;
  setGenerationError: (error: string | null) => void;
  reset: () => void;
  buildRequest: () => GenerateRequest;
}

const defaultState = {
  currentStep: 1,
  totalSteps: 4,
  selectedFestival: null,
  selectedIndustry: null,
  businessName: '',
  logoUrl: null,
  logoFile: null,
  message: '',
  phone: '',
  address: '',
  tone: 'festive',
  language: 'english',
  canvasSize: CANVAS_SIZES[0],
  generatedContent: null,
  backgroundImageUrl: null,
  isGenerating: false,
  generationError: null,
};

export const useCreateStore = create<CreateState>((set, get) => ({
  ...defaultState,

  setStep: (step) => set({ currentStep: step }),
  nextStep: () => set((state) => ({ currentStep: Math.min(state.currentStep + 1, state.totalSteps) })),
  prevStep: () => set((state) => ({ currentStep: Math.max(state.currentStep - 1, 1) })),
  setFestival: (festival) => set({ selectedFestival: festival }),
  setIndustry: (industry) => set({ selectedIndustry: industry }),
  setBusinessName: (businessName) => set({ businessName }),
  setLogoUrl: (logoUrl) => set({ logoUrl }),
  setLogoFile: (logoFile) => set({ logoFile }),
  setMessage: (message) => set({ message }),
  setPhone: (phone) => set({ phone }),
  setAddress: (address) => set({ address }),
  setTone: (tone) => set({ tone }),
  setLanguage: (language) => set({ language }),
  setCanvasSize: (canvasSize) => set({ canvasSize }),
  setGeneratedContent: (generatedContent) => set({ generatedContent }),
  setBackgroundImageUrl: (backgroundImageUrl) => set({ backgroundImageUrl }),
  setGenerating: (isGenerating) => set({ isGenerating }),
  setGenerationError: (generationError) => set({ generationError }),
  reset: () => set(defaultState),

  buildRequest: (): GenerateRequest => {
    const state = get();
    return {
      festival: state.selectedFestival?.id ?? '',
      industry: state.selectedIndustry?.id ?? '',
      businessName: state.businessName,
      message: state.message,
      tone: state.tone as GenerateRequest['tone'],
      language: state.language as GenerateRequest['language'],
      canvasSize: state.canvasSize,
      logoUrl: state.logoUrl ?? undefined,
    };
  },
}));
