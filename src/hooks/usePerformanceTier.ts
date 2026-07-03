import { useEffect, useRef, useState } from 'react';
import type { QualityTier } from '../types/scene.types';

/**
 * Detects GPU capabilities and returns appropriate quality tier.
 * Uses WebGL renderer info to estimate GPU power.
 */
export function usePerformanceTier(): QualityTier {
  const [tier, setTier] = useState<QualityTier>('high');
  const detected = useRef(false);

  useEffect(() => {
    if (detected.current) return;
    detected.current = true;

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');

      if (!gl) {
        setTier('low');
        return;
      }

      const webgl = gl as WebGLRenderingContext;
      const debugInfo = webgl.getExtension('WEBGL_debug_renderer_info');
      const renderer = debugInfo
        ? webgl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)
        : '';
      const rendererStr = (renderer as string).toLowerCase();

      // Mobile detection
      const isMobile = /android|iphone|ipad|mobile/i.test(navigator.userAgent);
      const isTouchDevice = 'ontouchstart' in window;

      // Low-end GPU keywords
      const lowEnd = ['intel', 'mesa', 'swiftshader', 'llvmpipe', 'virtualbox'];
      const isLowEnd = lowEnd.some((keyword) => rendererStr.includes(keyword));

      if (isMobile || isTouchDevice) {
        setTier(isLowEnd ? 'low' : 'medium');
      } else if (isLowEnd) {
        setTier('medium');
      } else {
        setTier('high');
      }

      canvas.remove();
    } catch {
      setTier('medium');
    }
  }, []);

  return tier;
}
