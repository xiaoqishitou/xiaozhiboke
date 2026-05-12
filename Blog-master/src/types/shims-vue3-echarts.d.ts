declare module 'vue3-echarts' {
  import type { DefineComponent } from 'vue';
  const VueECharts: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>;
  /** 与部分页面中的命名 import 一致 */
  export { VueECharts as VueEcharts };
  export default VueECharts;
}
