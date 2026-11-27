import { toCanvas } from 'html-to-image';
import * as THREE from 'three';

const textureCache = new Map<string, THREE.Texture>();

/**
 * Generates a warm aged dossier paper fallback texture while high-DPI snapshots warm up.
 */
export function createPaperFallbackTexture(label?: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 672;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#EFECE1';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(120, 108, 86, 0.14)';
    ctx.lineWidth = 1;
    for (let y = 28; y < canvas.height; y += 28) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    if (label) {
      ctx.fillStyle = 'rgba(30, 30, 30, 0.35)';
      ctx.font = '14px monospace';
      ctx.fillText(label, 28, 42);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Captures a DOM element at 2x DPI via html-to-image and caches it as a THREE.Texture.
 */
export async function capturePageTexture(
  key: string,
  element: HTMLElement | null
): Promise<THREE.Texture | null> {
  if (!element) return null;
  const existing = textureCache.get(key);
  if (existing) return existing;

  try {
    const canvas = await toCanvas(element, {
      pixelRatio: 1.5,
      cacheBust: false,
      skipFonts: true,
    });
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    textureCache.set(key, tex);
    return tex;
  } catch {
    return null;
  }
}

export function getCachedTexture(key: string): THREE.Texture | undefined {
  return textureCache.get(key);
}
