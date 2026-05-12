/// <reference types="vite/client" />

declare module '@/assets/images/icon/*' {
  const src: string;
  export default src;
}

declare module 'nprogress';
declare module 'crypto-js';
declare module 'base-64';
declare module 'element-plus/dist/locale/zh-cn.mjs';
declare module '@kangc/v-md-editor/lib/preview';
declare module '@kangc/v-md-editor/lib/theme/github.js';
declare module '@kangc/v-md-editor/lib/plugins/copy-code/index';
declare module 'pinia-plugin-persist';
declare module '@wangeditor/editor-for-vue';
declare module 'pdfjs-dist/build/pdf';
declare module 'pdfjs-dist/build/pdf.worker.entry';

interface PlusRuntime {
  key: {
    addEventListener(event: string, callback: () => void, capture?: boolean): void;
  };
}

declare global {
  var plus: PlusRuntime;
  /** Vanta.js 全局（如 BIRDS） */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  var VANTA: any;

  interface Window {
    ActiveXObject?: new (progid: string) => unknown;
    pio_instance?: unknown;
    webkitBackingStorePixelRatio?: number;
    mozBackingStorePixelRatio?: number;
    msBackingStorePixelRatio?: number;
    oBackingStorePixelRatio?: number;
    backingStorePixelRatio?: number;
  }

  interface HTMLElement {
    _pioHandler?: (e: Event) => void;
  }

  interface CanvasRenderingContext2D {
    webkitBackingStorePixelRatio?: number;
    mozBackingStorePixelRatio?: number;
    msBackingStorePixelRatio?: number;
    oBackingStorePixelRatio?: number;
    backingStorePixelRatio?: number;
  }

  var ActiveXObject: (new (progid: string) => unknown) | undefined;
}

export {};
