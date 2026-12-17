'use client';

import { useEffect } from 'react';

/* Mounts the same Three.js layer the static site loads with
   <script type="module" src="assets/three-scene.js">, once the DOM is ready. */
export default function HeroThree() {
  useEffect(() => {
    let disposed = false;
    let handle: { dispose: () => void } | null = null;

    import('@/lib/three-scene')
      .then((mod) => {
        if (disposed) return;
        handle = mod.boot();
      })
      .catch((err) => {
        document.documentElement.classList.add('no-webgl');
        console.error('3D scene failed to start', err);
      });

    return () => {
      disposed = true;
      if (handle) handle.dispose();
      document.documentElement.classList.remove('has-webgl');
    };
  }, []);

  return null;
}
