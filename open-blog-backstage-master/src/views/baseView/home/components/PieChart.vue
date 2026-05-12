<template>
  <div class="pie-chart-warp">
    <div :id="chartId" class="pie-chart"></div>
  </div>
</template>

<script lang="ts" setup>
import * as echarts from 'echarts';
import { onMounted, watch } from 'vue';

const props = defineProps({
  chartId: {
    type: String,
    default: 'pie-chart'
  },
  title: {
    type: String,
    default: ''
  },
  color: {
    type: Array,
    default: () => ['#5470C6', '#91CC75', '#FAC858', '#EE6666', '#73C0DE']
  },
  data: {
    type: Array,
    default: () => []
  }
});

let myChart: echarts.ECharts | null = null;

const getOptions = () => ({
  color: props.color,
  tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
  legend: { orient: 'vertical', right: '5%', top: 'center' },
  series: [
    {
      name: props.title,
      type: 'pie',
      radius: ['35%', '60%'],
      center: ['40%', '50%'],
      avoidLabelOverlap: false,
      label: { show: true, formatter: '{b}\n{d}%' },
      data: props.data
    }
  ]
});

const renderChart = () => {
  if (myChart) myChart.setOption(getOptions(), true);
};

const resize = () => { myChart && myChart.resize(); };

onMounted(() => {
  const dom = document.getElementById(props.chartId);
  if (dom) {
    myChart = echarts.init(dom);
    renderChart();
  }
});

watch(() => props.data, () => renderChart());
watch(() => props.color, () => renderChart());

defineExpose({ resize });
</script>

<style lang="scss" scoped>
.pie-chart-warp {
  width: 100%;
  height: 100%;
  .pie-chart {
    width: 100%;
    height: 100%;
    min-height: 280px;
  }
}
</style>