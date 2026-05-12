<!--
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2025-12-27 10:38:10
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2026-02-09 15:12:53
 * @FilePath: /BLOG/src/views/about/me/MonthTotalLineCharts.vue
-->
<template>
  <VueEcharts v-loading="state.loading" id="visit-chart" class="chart" :option="state.options" autoresize style="height: 240px" />
</template>

<script lang="ts" setup>
import moment from 'moment';
import { getBlogVisitByType } from '@/api/common';
import { VueEcharts } from 'vue3-echarts';
import * as echarts from 'echarts';
import { addOpacity } from '@/utils/theme';
import { reactive, computed, watch } from 'vue';
const props = defineProps({
  isMobi: {
    type: Boolean,
    default: false
  },
  month: {
    type: String || Date,
    default: moment().format('YYYY-MM')
  }
});
const state = reactive({
  loading: false,
  chartsConfig: {
    title: '博客访问量统计',
    subTitle: '',
    unit: '人次',
    hoverTitle: '',
    color: '#25BBE4',
    smooth: true,
    date: [],
    month: [],
    dataList: [],
    dataZoomStart: moment().subtract(6, 'month').add(1, 'day').format('YYYY-MM-DD'),
    dataZoomEnd: moment().format('YYYY-MM-DD')
  },
  options: {}
});

const getOptions = () => {
  const getInterval = (dataLength: number) => {
    return props.isMobi ? 3 : dataLength / 10; // 固定间隔为1
  };
  return {
    grid: {
      top: '16%',
      left: '3%',
      right: '3%',
      bottom: '14%',
      containLabel: true,
      backgroundColor: '#00B42A' // 设置绘图区背景颜色
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
        shadowStyle: {
          color: addOpacity(state.chartsConfig.color, 0.1)
        }
      },
      formatter: (params: any) => {
        return `</span>${state.chartsConfig.date[params[0].dataIndex]}<br/>${params[0].marker}${state.chartsConfig.hoverTitle || state.chartsConfig.title}：<span style="color:${
          state.chartsConfig.color
        }">${params[0].value} ${state.chartsConfig.unit}</span></span>`;
      }
    },
    title: {
      show: false,
      text: '单位：分',
      left: '0%', // 调整标题位置
      top: 0,
      textStyle: {
        // 没有指定颜色，所以标签颜色保持默认
        color: '#4c4c4c',
        fontSize: '12px',
        fontWeight: '400'
      }
    },
    legend: {
      top: '1%',
      right: '2%',
      itemHeight: 0
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      axisTick: {
        // 隐藏刻度线
        show: false
      },
      axisLine: {
        // X轴设置轴线颜色
        show: true,
        lineStyle: {
          color: '#BBC3D8'
        }
      },
      axisLabel: {
        textStyle: {
          color: '#63709C'
        },
        margin: 12,
        // interval: 0,
        // interval: getInterval(state.chartsConfig.month.length), // 标签间隔 不设置为自动
        // rotate: 45, // 标签旋转角度
        fontSize: 10 // 减小字体大小
      },
      splitLine: {
        show: true,
        lineStyle: {
          // 网格 竖线
          color: '#EDEFF3',
          type: 'dashed' // 设置为虚线
        }
      },
      data: state.chartsConfig.month
    },
    yAxis: {
      type: 'value',
      nameGap: 20,
      name: state.chartsConfig.unit ? '单位: ' + state.chartsConfig.unit : '',
      splitLine: {
        show: true,
        lineStyle: {
          // 网格 横线
          color: '#EDEFF3',
          type: 'dashed' // 设置为虚线
        }
      },
      axisLabel: {
        show: true,
        textStyle: {
          // 没有指定颜色，所以标签颜色保持默认
          fontSize: 10
        }
      }
    },
    series: [
      {
        name: state.chartsConfig.subTitle || state.chartsConfig.title, // 折线图的名称,
        type: 'line',
        smooth: state.chartsConfig.smooth, // 是否平滑曲线显示
        symbol: 'emptyCircle',
        symbolSize: 6,
        showSymbol: false,
        itemStyle: {
          normal: {
            color: state.chartsConfig.color, // 折线的颜色,
            borderColor: addOpacity(state.chartsConfig.color, 0.3), // 折线边框颜色
            borderWidth: 0
          }
        },
        // 在单个图表实例中存在多个y轴的时候有用
        lineStyle: {
          color: state.chartsConfig.color, // 折线的颜色,
          width: 2
        },
        label: {
          show: false, // 显示数值
          position: 'top', // 数值显示在柱子上方
          color: '#63709C' // 数值颜色
        },
        emphasis: {
          showSymbol: true,
          symbol: 'circle',
          itemStyle: {
            color: state.chartsConfig.color,
            borderColor: addOpacity(state.chartsConfig.color, 0.4), // 边框颜色
            borderWidth: 6 // 边框宽度
          }
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: addOpacity(state.chartsConfig.color, 0.7) },
            { offset: 0.5, color: addOpacity(state.chartsConfig.color, 0.3) },
            { offset: 1, color: addOpacity(state.chartsConfig.color, 0) }
          ])
        },
        data: state.chartsConfig.dataList
      }
    ],
    dataZoom: [
      {
        type: 'slider',
        // start: 0, // 百分比
        // end: 100,
        dataZoomId: 'slider-zoom',
        startValue: state.chartsConfig.dataZoomStart, // x轴上的数值
        endValue: state.chartsConfig.dataZoomEnd, // x轴上的数值
        bottom: 10,
        height: 12,
        width: '90%',
        left: 'center',
        handleIcon:
          'path://M10.7,11.9v-1.3H9.3v1.3c-4.9,0.3-8.8,4.4-8.8,9.4c0,5,3.9,9.1,8.8,9.4v1.3h1.3v-1.3c4.9-0.3,8.8-4.4,8.8-9.4C19.5,16.3,15.6,12.2,10.7,11.9z M13.3,24.4H6.7V23h6.6V24.4z M13.3,19.6H6.7v-1.4h6.6V19.6z',
        handleSize: '100%',
        fillerColor: addOpacity(state.chartsConfig.color, 0.1),
        fillerColorAlpha: 0.3,
        handleStyle: {
          color: state.chartsConfig.color,
          shadowBlur: 6,
          shadowColor: addOpacity(state.chartsConfig.color, 0.3)
        }
      }
    ]
  };
};
state.options = getOptions();

const getBlogMonthVisitFn = () => {
  // 近两年的数据
  const params = {
    type: 'custom',
    // 两年前的今天
    start: moment().subtract(2, 'year').add(1, 'day').format('YYYY-MM-DD') + ' 00:00:00',
    end: moment().format('YYYY-MM-DD') + '23:59:59'
  };
  state.loading = true;
  getBlogVisitByType(params)
    .then(res => {
      state.chartsConfig.month = [];
      state.chartsConfig.dataList = [];
      res.data.forEach((item: any) => {
        (state.chartsConfig as any).month.push(item.date ? moment(item.date).format('YYYY-MM-DD') : '');
        (state.chartsConfig as any).date.push(item.date ? moment(item.date).format('YYYY-MM-DD') : '');
        (state.chartsConfig as any).dataList.push(item.total);
      });
      state.options = getOptions();
    })
    .finally(() => {
      state.loading = false;
    });
};
getBlogMonthVisitFn();

const handleVisitTypeChange = (type: string) => {
  let start = ''
  const end = moment().format('YYYY-MM-DD');
  if (type == '1') {
    start = moment().subtract(2, 'year').add(1, 'day').format('YYYY-MM-DD');
  } else if (type == '2') {
    start = moment().subtract(6, 'month').add(1, 'day').format('YYYY-MM-DD');
  } else if (type == '3') {
    start = moment().subtract(1, 'month').add(1, 'day').format('YYYY-MM-DD');
  }
  state.chartsConfig.dataZoomStart = start;
  state.chartsConfig.dataZoomEnd = end;
  state.options = getOptions();
}

defineExpose({
  getBlogMonthVisitFn,
  handleVisitTypeChange
});

watch(
  () => props.month,
  (n, o) => {
    if (n !== o) {
      state.loading = true;
      getBlogMonthVisitFn();
    }
  }
);
</script>
