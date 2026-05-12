<!--
 * @Description: 首页 - 博客数据统计
-->
<template>
  <div class="index-warp">
    <div class="padding-warp">
      <el-row :gutter="0">
        <el-col style="margin-bottom: 10px" :span="16" :md="16" :sm="24" :xs="24">
          <div class="left-warp" :style="{ padding: state.isMobile ? '0 12px' : '0 20px' }">
            <!-- 统计卡片 -->
            <div class="top-total-warp" v-loading="state.totalLoading">
              <div v-for="(item, index) in state.totalList" :key="item.title"
                class="total-item" :style="{ backgroundColor: item.bgColor, width: state.totalItemWidth }"
              >
                <div class="total-title">{{ item.title }}</div>
                <div class="total-value">
                  <CountTo :startVal="0" :endVal="item.value" :duration="1000" :decimals="0"></CountTo>
                  <span class="unit">{{ item.unit }}</span>
                </div>
              </div>
            </div>
            <!-- 图表区域 -->
            <div class="bottom-chart-warp">
              <!-- 文章月度发布统计（条形图） -->
              <div class="chart-item">
                <div class="title-warp">
                  <div class="title-label">文章发布趋势（近12个月）</div>
                  <div class="more-warp" @click="handleMore('/blog/article/list')">
                    详情 <i class="iconfont icon-gengduo1"></i>
                  </div>
                </div>
                <BarChart ref="barRef" v-loading="state.articleChartLoading"
                  :color="[state.themeColor, getLightColor(state.themeColor, 0.6)]"
                  :x-axis="state.articleMonthly.months"
                  :series-m="state.articleMonthly.counts"
                  :series-b="[]"
                  series-m-name="文章数"
                  series-b-name="" />
              </div>
              <!-- 评论趋势 + 饼图 -->
              <div class="chart-row">
                <!-- 评论近7天趋势（条形/折线图） -->
                <div class="chart-item chart-half">
                  <div class="title-warp">
                    <div class="title-label">评论趋势（近7天）</div>
                  </div>
                  <LineChart v-loading="state.commentTrendLoading" ref="lineRef"
                    :color="[state.themeColor]"
                    title="评论数"
                    :x-axis="state.commentTrend.dates"
                    :series="state.commentTrend.counts"
                    series-name="评论数" />
                </div>
                <!-- 评论类型分布（饼图） -->
                <div class="chart-item chart-half">
                  <div class="title-warp">
                    <div class="title-label">评论类型分布</div>
                  </div>
                  <PieChart v-loading="state.pieLoading" chart-id="comment-pie"
                    title="评论类型" :data="state.commentTypeDist"
                    :color="['#5470C6', '#91CC75']" />
                </div>
              </div>
              <!-- 用户角色分布（饼图） -->
              <div class="chart-item">
                <div class="title-warp">
                  <div class="title-label">用户角色分布</div>
                </div>
                <PieChart v-loading="state.pieLoading" chart-id="user-role-pie"
                    title="用户角色" :data="state.userRoleDist"
                    :color="['#5470C6', '#91CC75', '#FAC858', '#EE6666']" />
              </div>
            </div>
          </div>
        </el-col>
        <el-col style="margin-bottom: 10px" :span="8" :md="8" :sm="24" :xs="24">
          <div class="right-warp" :style="{ padding: state.isMobile ? '0 12px' : '0 20px' }">
            <el-card class="info-card">
              <template #header><div class="clearfix"><span>个人信息</span></div></template>
              <div>
                <div class="avatar-warp">
                  <el-avatar :size="80" icon="el-icon-user-solid" shape="circle"
                    :src="state.avaterUrl || (state.user.sex == 1 ? manAvatarDefault : girlAvatarDefault)" fit="fill"></el-avatar>
                </div>
                <ul class="list-group list-group-striped">
                  <li class="list-group-item"><div class="lable">用户名</div><div class="pull-right">{{ state.user.user_name || '/' }}</div></li>
                  <li class="list-group-item"><div class="lable">用户昵称</div><div class="pull-right">{{ state.user.nick_name || '/' }}</div></li>
                  <li class="list-group-item"><div class="lable">手机号码</div><div class="pull-right">{{ state.user.phonenumber || '/' }}</div></li>
                  <li class="list-group-item"><div class="lable">用户邮箱</div><div class="pull-right">{{ state.user.email || '/' }}</div></li>
                  <li class="list-group-item"><div class="lable">所属角色</div><div class="pull-right">{{ state.user.role_str || state.user.role_key || '/' }}</div></li>
                  <li class="list-group-item"><div class="lable">创建日期</div><div class="pull-right">{{ state.user.create_time ? moment(state.user.create_time).format('YYYY-MM-DD') : '/' }}</div></li>
                </ul>
              </div>
            </el-card>
            <div class="calendar-warp">
              <el-card class="info-card">
                <template #header>
                  <div class="calendar" style="display:flex;justify-content:space-between;align-items:center">
                    <span>日历</span>
                    <span>{{ moment(state.calendar).format('YYYY 年 MM 月') }}</span>
                  </div>
                </template>
                <el-calendar v-model="state.calendar" ref="calendarRef">
                  <template #header="{ date }"><span></span>
                    <el-button-group>
                      <el-button size="small" @click="selectDate('prev-month')">&lt;</el-button>
                      <el-button size="small" @click="selectDate('today')">今天</el-button>
                      <el-button size="small" @click="selectDate('next-month')">&gt;</el-button>
                    </el-button-group>
                  </template>
                  <template #date-cell="{ data }">
                    <div class="cell-warp" style="width:100%;height:100%;display:flex;justify-content:center;align-items:center">
                      <p :class="data.isSelected ? 'is-selected' : ''">{{ data.day.split('-')[2] }}</p>
                    </div>
                  </template>
                </el-calendar>
              </el-card>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup>
import { getBlogStats, getArticleMonthlyStats, getCommentTypeDist, getUserRoleDist, getCommentTrend } from '@/api/home';
import girlAvatarDefault from '@/assets/images/girl.png';
import manAvatarDefault from '@/assets/images/man.png';
import router from '@/router';
import { useAppStore } from '@/store/common';
import { usePGCStore } from '@/store/projectGloabalConfig';
import { isMobile } from '@/utils/common';
import { getLightColor, getRandomColor } from '@/utils/theme';
import moment from 'moment';
import { onUnmounted, reactive, ref, watch } from 'vue';
import BarChart from './components/BarChart.vue';
import LineChart from './components/LineChart.vue';
import PieChart from './components/PieChart.vue';

const pgc = usePGCStore();
const appStore = useAppStore();
const barRef = ref(null);
const lineRef = ref(null);
const calendarRef = ref(null);

let themeColor = ref(pgc.themeColor);
let lightThemeColor = ref(getLightColor(themeColor.value, 0.3));

const state = reactive({
  totalLoading: false,
  articleChartLoading: false,
  commentTrendLoading: false,
  pieLoading: false,
  isMobile: isMobile(993),
  totalItemWidth: isMobile(470) ? '100%' : isMobile(993) ? '40%' : '20%',
  themeColor: pgc.themeColor,
  // 统计卡片
  totalList: [
    { title: '用户总数', value: 0, unit: '人', bgColor: '#5470C6' },
    { title: '文章总数', value: 0, unit: '篇', bgColor: '#91CC75' },
    { title: '评论总数', value: 0, unit: '条', bgColor: '#FAC858' },
    { title: '总阅读量', value: 0, unit: '', bgColor: '#EE6666' }
  ],
  // 文章月度
  articleMonthly: { months: [], counts: [] },
  // 评论趋势
  commentTrend: { dates: [], counts: [] },
  // 评论类型分布
  commentTypeDist: [],
  // 用户角色分布
  userRoleDist: [],
  // 个人信息
  calendar: new Date(),
  user: appStore.user,
  avaterUrl: appStore.user.avatar || ''
});

// 获取统计数据
const fetchBlogStats = () => {
  state.totalLoading = true;
  getBlogStats().then(res => {
    if (res.code === 200) {
      const d = res.data;
      state.totalList[0].value = d.userCount || 0;
      state.totalList[1].value = d.articleCount || 0;
      state.totalList[2].value = d.commentCount || 0;
      state.totalList[3].value = d.totalReadCount || 0;
    }
  }).finally(() => { state.totalLoading = false; });
};

// 获取文章月度统计
const fetchArticleMonthly = () => {
  state.articleChartLoading = true;
  getArticleMonthlyStats().then(res => {
    if (res.code === 200) {
      state.articleMonthly = res.data;
    }
  }).finally(() => { state.articleChartLoading = false; });
};

// 获取评论趋势
const fetchCommentTrend = () => {
  state.commentTrendLoading = true;
  getCommentTrend().then(res => {
    if (res.code === 200) {
      state.commentTrend = res.data;
    }
  }).finally(() => { state.commentTrendLoading = false; });
};

// 获取饼图数据
const fetchPieData = () => {
  state.pieLoading = true;
  Promise.all([getCommentTypeDist(), getUserRoleDist()]).then(reses => {
    if (reses[0].code === 200) state.commentTypeDist = reses[0].data;
    if (reses[1].code === 200) state.userRoleDist = reses[1].data;
  }).finally(() => { state.pieLoading = false; });
};

// 初始化
const init = () => {
  fetchBlogStats();
  fetchArticleMonthly();
  fetchCommentTrend();
  fetchPieData();
};
init();

// 点击详情
const handleMore = path => router.push(path);

// 日历
const selectDate = val => { if (calendarRef.value) calendarRef.value.selectDate(val); };

// 响应式
const resizeCallback = () => {
  barRef.value?.resize?.();
  lineRef.value?.resize?.();
  state.isMobile = isMobile(993);
  if (isMobile(470)) state.totalItemWidth = '100%';
  else if (!isMobile(470) && isMobile(993)) state.totalItemWidth = '40%';
  else state.totalItemWidth = '20%';
};
window.addEventListener('resize', resizeCallback);

onUnmounted(() => window.removeEventListener('resize', resizeCallback));

watch(() => pgc.themeColor, n => {
  state.themeColor = n;
  themeColor.value = n;
  lightThemeColor.value = getLightColor(n, 0.3);
});
</script>

<style scoped lang="scss">
.index-warp {
  height: 100%; width: 100%; padding: 20px 8px; overflow: hidden;
  .padding-warp {
    width: 100%; height: 100%; overflow-y: auto; overflow-x: hidden;
    .left-warp {
      display: flex; flex-direction: column;
      .top-total-warp {
        display: flex; flex-wrap: wrap; justify-content: space-around; align-items: center;
        .total-item {
          min-width: 145px; padding: 15px 10px; margin: 8px 0; border-radius: 5px;
          border: 1px solid #eee; width: 20%; box-shadow: 0 0 10px #eee;
          display: flex; flex-direction: column; justify-content: center; color: #fff;
          .total-title { font-size: 16px; font-weight: bold; margin-bottom: 10px; text-align: center; text-wrap: nowrap; }
          .total-value { font-size: 20px; font-weight: bold; font-family: DSDIGI; text-align: center; text-wrap: nowrap;
            .unit { font-size: 12px; font-weight: normal; margin-left: 5px; }
          }
        }
      }
      .bottom-chart-warp {
        width: 100%; flex: 1; margin-top: 20px; display: flex; flex-direction: column;
        .chart-row { display: flex; gap: 15px; width: 100%;
          .chart-half { width: 50%; min-width: 300px; }
        }
        .chart-item { margin: 30px 0; width: 100%; flex: 1;
          .title-warp { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;
            .title-label { font-size: 15px; font-weight: bold; display: flex; align-items: center;
              &::before { content: ''; display: inline-block; width: 5px; height: 15px; margin-right: 5px; background-color: v-bind(themeColor); }
            }
            .more-warp { display: flex; align-items: center; color: v-bind(lightThemeColor); cursor: pointer; font-size: 12px;
              i { font-size: 12px; margin-left: 5px; }
              &:hover { color: v-bind(themeColor); }
            }
          }
        }
      }
    }
    .right-warp {
      .info-card {
        width: 100%;
        .list-group-striped li { width: 100%; height: 40px; line-height: 40px; border-bottom: 1px solid #f0f0f0; display: flex; justify-content: space-between; align-items: center; }
        .list-group-striped li:first-child { border-top: 1px solid #f0f0f0; }
        .avatar-warp { display: flex; justify-content: center; align-items: center; padding: 20px; padding-top: 0; }
      }
      .calendar-warp { margin-top: 20px; margin-bottom: 15px;
        :deep(.el-calendar-day) { height: 40px; }
      }
    }
  }
}
</style>