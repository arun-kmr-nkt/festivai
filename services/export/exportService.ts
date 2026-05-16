'use client';

import type { ExportFormat } from '@/types';

export async function exportCanvas(
  fabricCanvas: unknown,
  format: ExportFormat,
  filename: string,
): Promise<void> {
  const canvas = fabricCanvas as {
    toDataURL: (opts: Record<string, unknown>) => string;
    width: number;
    height: number;
  };

  if (format === 'pdf') {
    await exportAsPdf(canvas, filename);
    return;
  }

  const mimeMap: Record<string, string> = {
    png: 'image/png',
    jpg: 'image/jpeg',
    webp: 'image/webp',
  };

  const dataURL = canvas.toDataURL({
    format: format === 'jpg' ? 'jpeg' : format,
    quality: 0.95,
    multiplier: 2,
  });

  downloadDataURL(dataURL, `${filename}.${format}`);
}

async function exportAsPdf(
  canvas: { toDataURL: (opts: Record<string, unknown>) => string; width: number; height: number },
  filename: string,
): Promise<void> {
  const { jsPDF } = await import('jspdf');

  const dataURL = canvas.toDataURL({ format: 'png', multiplier: 2 });
  const { width, height } = canvas;

  const orientation = width > height ? 'landscape' : 'portrait';
  const pdf = new jsPDF({
    orientation,
    unit: 'px',
    format: [width, height],
  });

  pdf.addImage(dataURL, 'PNG', 0, 0, width, height);
  pdf.save(`${filename}.pdf`);
}

function downloadDataURL(dataURL: string, filename: string): void {
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataURL;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function canvasToBlob(fabricCanvas: unknown): Promise<Blob> {
  const canvas = fabricCanvas as { toDataURL: (opts: Record<string, unknown>) => string };
  const dataURL = canvas.toDataURL({ format: 'png', multiplier: 1 });
  const response = await fetch(dataURL);
  return response.blob();
}

export async function canvasToDataURL(fabricCanvas: unknown): Promise<string> {
  const canvas = fabricCanvas as { toDataURL: (opts: Record<string, unknown>) => string };
  return canvas.toDataURL({ format: 'png', multiplier: 0.3 });
}
