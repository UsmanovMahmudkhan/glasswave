/// <reference types="vite/client" />

import type { GlassWaveApi } from '../shared/types';

declare global {
  interface Window {
    glasswave: GlassWaveApi;
  }
}
