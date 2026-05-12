/** 兼容 querySelector 等为 Element 时访问布局/表单 API 的写法 */
declare global {
  interface Element {
    src?: string;
    offsetTop: number;
    offsetHeight: number;
    offsetParent: Element | null;
    focus(options?: FocusOptions): void;
  }
}

export {};
