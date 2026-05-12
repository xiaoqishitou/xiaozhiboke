<!--
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-08-14 10:00:17
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2026-02-09 11:16:28
 * @FilePath: /BLOG/src/views/about/me/index.vue
-->
<template>
  <div class="page-wrap">
    <PageTopCover :moduleTitle="'本大大'" :imgIcon="'me.webp'" :coverImg="getOnlineImgUrl('219')" :isMobile="isMobi" :modulDesc="''" :isArticle="false"></PageTopCover>
    <div class="page-container-wrap" :class="{ 'm-page-container-wrap': isMobi }">
      <div class="max-width-wrap">
        <div class="page-content-inner">
          <div class="avatar-saying-wrap kbn-custom intersection-observer" data-tip="这是我的 「个人标签」！">
            <div class="saying-wrap left-saying">
              <div
                class="saying-text"
                :class="'left' + index"
                :style="{ 'margin-right': index == 1 || index == 2 ? (isMobi ? '25px' : '15px') : 0 }"
                v-for="(saying, index) in state.leftSayings"
                :key="index">
                <span>{{ saying }}</span>
              </div>
            </div>
            <div class="avatar-wrap">
              <div class="bg-wrap">
                <div class="line-rote" v-if="!isMobi"></div>
                <img :src="state.avatar" class="avatar-img" />
              </div>
            </div>
            <div class="saying-wrap right-saying">
              <div
                class="saying-text"
                :class="'right' + index"
                :style="{ 'margin-left': index == 1 || index == 2 ? (isMobi ? '25px' : '15px') : 0 }"
                v-for="(saying, index) in state.rightSayings"
                :key="index">
                <span>{{ saying }}</span>
              </div>
            </div>
          </div>

          <div class="info-wrap-1">
            <div class="info-1-item me-wrap intersection-observer kbn-custom" data-tip="这是我的 「个人信息」！">
              <div class="me-1">Hello 很荣幸遇见你</div>
              <div class="me-2">
                我叫
                <div class="name">小汁</div>
              </div>
              <div class="me-3">
                一名
                <div class="name">C# 开发工程师 🧑‍💻</div>
                <div class="jianli pointer" @click="handleViewJian">
                  <ToolTip content="我的简历">
                    <img style="width: 20px; height: 20px" src="@/assets/images/icon/icon-jianli.svg" />
                  </ToolTip>
                </div>
              </div>
              <div class="me-4">
                <div class="kbn-chart email" data-tip="email: 2466604994@qq.com">
                  <img :src="iconEmail" />
                  <span class="text">snows_l@163.com</span>
                </div>
                <div class="kbn-chart qq" data-tip="QQ: 2466604994">
                  <img :src="iconQQ" />
                  <span class="num-f text">2466604994</span>
                </div>
                <div class="kbn-chart wx" data-tip="Wechat: 汁">
                  <img :src="iconWeixin" />
                  <span class="text">snows__l</span>
                </div>
              </div>

              <div class="weizhi">
                <ToolTip content="现居：广东深圳，故乡：湖南">
                  <img style="width: 40px; height: 40px" src="@/assets/images/icon/icon-dingwei.svg" />
                </ToolTip>
              </div>
            </div>
            <div class="hobby-wrap info-1-item kbn-custom intersection-observer" :indicator-position="'outside'" data-tip="这是我的 「兴趣爱好」！">
              <div class="title">HOBBY</div>
              <el-carousel style="margin-top: 30px" :type="!isMobi ? 'card' : ''" :interval="2000" :loop="true">
                <el-carousel-item v-for="(item, index) in state.hobbyList" :key="item.name">
                  <div class="hobby-item-item">
                    <div class="text">{{ item.name }}</div>
                    <LImg style="width: 100%; height: 100%" :src="item.img" :index="index" :preview="state.hobbyList.map(item => item.img)" />
                  </div>
                </el-carousel-item>
              </el-carousel>
            </div>
          </div>

          <div class="info-wrap-2">
            <div class="visit-wrap kbn-custom intersection-observer" data-tip="「访问统计」！">
              <div class="title">访问统计</div>
              <div class="visit-item-wrap" v-loading="{ value: state.blogVisitLoading, style: { borderRadius: '10px' } }">
                <div class="visit-item">
                  <div class="visit-item-title">今日访问</div>
                  <CountTo
                    class="visit-item-num"
                    :startVal="0"
                    :endVal="state.blogVisitTotal.today * 1 || 1"
                    :duration="1000"
                    :prefix="''"
                    :suffix="''"
                    :decimals="0"
                    :decimal="'.'"
                    :separator="','"></CountTo>
                </div>
                <div class="visit-item">
                  <div class="visit-item-title">昨日访问</div>
                  <CountTo
                    class="visit-item-num"
                    :startVal="0"
                    :endVal="state.blogVisitTotal.yeasterday * 1"
                    :duration="1000"
                    :prefix="''"
                    :suffix="''"
                    :decimals="0"
                    :decimal="'.'"
                    :separator="','"></CountTo>
                </div>
                <div class="visit-item">
                  <div class="visit-item-title">本月访问</div>
                  <CountTo
                    class="visit-item-num"
                    :startVal="0"
                    :endVal="state.blogVisitTotal.currentMonth * 1"
                    :duration="1000"
                    :prefix="''"
                    :suffix="''"
                    :decimals="0"
                    :decimal="'.'"
                    :separator="','"></CountTo>
                </div>
                <div class="visit-item">
                  <div class="visit-item-title">总访问</div>
                  <CountTo
                    class="visit-item-num"
                    :startVal="0"
                    :endVal="state.blogVisitTotal.sum * 1"
                    :duration="1000"
                    :prefix="''"
                    :suffix="''"
                    :decimals="0"
                    :decimal="'.'"
                    :separator="','"></CountTo>
                </div>
              </div>
            </div>
            <div class="site-wrap intersection-observer kbn-custom" data-tip="「网站信息」！">
              <div class="before">
                <div class="before-wrap">
                  <div class="title">关于本网站</div>
                  <div class="content">
                    一款基于
                    <span>前端（vue3）</span>
                    、
                    <span>后端（node.js）</span>
                    、
                    <span>数据库（mysql）</span>
                    原生程度达
                    <span>99%，</span>
                    的前后端分离的个人技术博客网站，在我不断地复制粘贴、复制粘贴，又复制粘贴的努力下，它（小汁 Blog）终于问世啦~~~~~~~
                  </div>
                  <div class="scrolling-text-wrap">
                    <div class="scrolling-text">
                      小伙伴们大家好，我是小汁，喜欢复制、粘贴，在今后的日子中，我还会将此博客继续完善、改进，期待的话可以互换友联，或者收藏博客。
                    </div>
                  </div>
                </div>
              </div>
              <div class="run-wrap">
                <div class="text run">已运行</div>
                <div class="time-wrap">
                  <IconHour24 class="time-24" />
                </div>
                <div class="text day">天</div>
              </div>
            </div>
          </div>
          <div class="my-label-wrap intersection-observer kbn-custom" data-tip="「最新访问记录」！">
            <div class="top" style="display: flex; justify-content: space-between">
              <div class="title">最新访问记录</div>
              <div class="opertion-wrap">
                <img class="icon-btn pointer" style="width: 20px; height: 20px" src="@/assets/images/icon/icon-refresh.svg" @click="refreshvisit(true)" />
                <img class="icon-btn pointer" style="width: 20px; height: 20px; margin: 0px 0 0 10px" src="@/assets/images/icon/icon-more.svg" @click="handleMore" />
              </div>
            </div>
            <div class="content-wrap" style="height: 258px">
              <el-table v-if="state.visitList.length > 0" :data="state.visitList" style="width: 100%" :effect="state.isDark">
                <el-table-column
                  v-for="item in state.visitColumns"
                  :prop="item.prop"
                  :label="item.label"
                  :width="item.w || undefined"
                  :min-width="item.widht || undefined"
                  align="center">
                  <template #default="scope">
                    <div class="line-1-ellipsis" :title="scope.row[item.prop]" :style="{ color: !scope.row[item.prop] ? '#ccc' : '' }">
                      <template v-if="item.prop === 'create_time'">
                        {{ scope.row.create_time }}
                      </template>
                      <template v-else-if="item.prop === 'browser'">
                        <IconLable type="browser" :value="scope.row.browser" showValue></IconLable>
                      </template>
                      <template v-else-if="item.prop === 'os'">
                        <IconLable type="os" :value="scope.row.os" showValue></IconLable>
                      </template>

                      <template v-else>
                        {{ scope.row[item.prop] || '无' }}
                      </template>
                    </div>
                  </template>
                </el-table-column>
              </el-table>
              <div class="empty" style="width: 100%; height: 100%" v-else>
                <Empty :text="'暂无访问记录~'" :loadingText="'访问记录正在拼命加载中...'" :loading="state.visitLoading" />
              </div>
            </div>
          </div>

          <div class="visity-month-totao-wrap intersection-observer kbn-custom" data-tip="「访问统计」！">
            <div class="title">访问统计</div>
            <div class="search-wrap" style="position: absolute; right: 2%; top: 24px;">
              <el-radio-group v-model="state.visitType" size="small" @change="handleVisitTypeChange">
                <el-radio-button v-for="item in state.visitTypes" :key="item.key" :value="item.key">
                  {{item.title}}
                </el-radio-button>
              </el-radio-group>
              
              
            </div>
            <div class="month-tatal-warp" style="padding: 0 12px 12px 12px">
              <MonthTotalLineCharts ref="monthTotalRef" :isMobi="isMobi" :month="state.monthTotalVisityDate" />
            </div>
          </div>

          <div class="visity-map-wrap intersection-observer kbn-custom" data-tip="「访问地区分布」！">
            <div class="title">访问地区分布</div>
            <MapCharts ref="mapRef" :isMobi="isMobi" />
          </div>

          <div class="my-label-wrap intersection-observer kbn-custom" data-tip="「技术栈」！">
            <div class="title">技术栈</div>
            <div class="content-wrap">
              <div
                class="my-label-item pointer hover-shadow"
                @click="handleToSkill(item.url)"
                v-for="item in state.skillList"
                :key="item.text"
                :style="{ border: '1px solid ' + item.color }">
                <span class="icon-wrap" v-if="item.img || item.textIcon">
                  <img style="height: 14px" v-if="item.img" :src="getImgIcon(item.img)" alt="" />
                  <span style="font-size: 15px" v-if="item.textIcon">{{ item.textIcon }}</span>
                </span>
                <span class="lable" :style="{ 'background-color': item.color, padding: item.img || item.textIcon ? '4px 10px 4px 6px' : '4px 10px 4px 10px' }">
                  {{ item.text }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
// import { ElDatePicker } from 'element-plus';
import moment from 'moment';
import { getBlogVisit, getLatestVisit } from '@/api/common';
import type { TableColumnType, VisitItem, State } from './types';
import iconEmail from '@/assets/images/icon/mail.png';
import iconQQ from '@/assets/images/icon/qq.png';
import iconWeixin from '@/assets/images/icon/weixin.png';
import hobbyTravel1 from '@/assets/images/about/hobby-travel1.jpg';
import hobbyTravel2 from '@/assets/images/about/hobby-travel2.jpg';
import hobbyTravel3 from '@/assets/images/about/hobby-travel3.jpg';
import hobbyTravel4 from '@/assets/images/about/hobby-travel4.jpg';
import MapCharts from '@/components/MapCharts/index.vue';
import MonthTotalLineCharts from './MonthTotalLineCharts.vue';
import useIntersectionObserver from '@/hooks/useIntersectionObserver';
import useResize from '@/hooks/useResize';
import { useAppStore } from '@/store/app';
import { getBackstageurl, getImgIcon, getOnlineImgUrl, getQQAvatar } from '@/utils/common';

import { getRandomColor } from '@/utils/theme';
import { ElCarousel, ElCarouselItem, ElTable, ElTableColumn, ElRadioGroup, ElRadioButton } from 'element-plus';
import { onMounted, onUpdated, reactive, watch, ref, nextTick } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const store = useAppStore();
const { isMobi } = useResize();
useIntersectionObserver(true);

const pcColums: TableColumnType[] = [
  { prop: 'ip', label: 'IP' },
  { prop: 'city', label: '城市' },
  { prop: 'os', label: '操作系统' },
  { prop: 'browser', label: '浏览器', w: '200px' },
  { prop: 'create_time', label: '访问时间', w: '170px' }
];

const mobileColums: TableColumnType[] = [
  { prop: 'ip', label: 'IP' },
  { prop: 'city', label: '城市' },
  { prop: 'os', label: '操作系统' }
];

const monthTotalRef = ref();
const mapRef = ref();

const state = reactive<State>({
  avatar: getQQAvatar(),
  leftSayings: ['不想被束缚 自由自在地去追求', '平平淡淡，简简单单', '内向', '渴望健康，平平安安才是真'],
  rightSayings: ['就活这一次 下次不来了', '身体才是革命的本钱', '逃跑吧 跑出这满是世俗的生活', '不求大富大贵 但求健健康康'],
  skillList: [
    { img: 'Vue.svg', text: 'VUE3', color: getRandomColor(), url: 'https://cn.vuejs.org/' },
    { img: 'CSS3.svg', text: 'CSS3', color: getRandomColor(), url: 'https://www.w3.org/Style/CSS/' },
    { img: 'html5.svg', text: 'HTML5', color: getRandomColor(), url: 'https://www.w3.org/TR/html5/' },
    { img: 'js.svg', text: 'JavaScript', color: getRandomColor(), url: 'https://developer.mozilla.org/zh-CN/docs/Web/JavaScript' },
    { img: 'ts.svg', text: 'TypeScript', color: getRandomColor(), url: 'https://typescript.bootcss.com/' },
    { img: 'Nodejs.png', text: 'node.js', color: getRandomColor(), url: 'https://www.nodeapp.cn/' },
    { textIcon: 'E', text: 'express', color: getRandomColor(), url: 'https://www.runoob.com/w3cnote/express-4-x-api.html' },
    { img: 'lodash.png', text: 'lodash', color: getRandomColor(), url: 'https://www.lodashjs.com/' },
    { img: 'axios.svg', text: 'Axios', color: getRandomColor(), url: 'http://www.axios-js.com/' },
    { img: 'vite.svg', text: 'VITE', color: getRandomColor(), url: 'https://cn.vitejs.dev/' },
    { textIcon: 'J', text: 'JWT', color: getRandomColor(), url: 'https://jwt.io/' },
    { textIcon: 'SQL', text: 'mysql', color: getRandomColor(), url: 'https://www.mysql.com/' },
    { img: 'element-plus.svg', text: 'ElImage', color: getRandomColor(), url: 'https://element-plus.org/zh-CN/component/image.html' },
    { img: 'element-plus.svg', text: 'ElToolTip', color: getRandomColor(), url: 'https://element-plus.org/zh-CN/component/tooltip.html' },
    { img: 'element-plus.svg', text: 'ElCarousel', color: getRandomColor(), url: 'https://element-plus.org/zh-CN/component/carousel.html' },
    { textIcon: 'F', text: 'vue3-flip-clock', color: getRandomColor(), url: 'https://www.npmjs.com/package/vue3-flip-clock' },
    { textIcon: 'C', text: 'vue3-count-to', color: getRandomColor(), url: 'https://www.npmjs.com/package/vue3-count-to' },
    { textIcon: 'Util', text: 'snows-utils', color: getRandomColor(), url: 'https://www.npmjs.com/package/snows-utils' },
    { textIcon: '❄', text: 'jparticles', color: getRandomColor(), url: 'https://jparticles.js.org/#/' },
    { textIcon: '📅', text: 'moment', color: getRandomColor(), url: 'https://momentjs.bootcss.com/' },
    { img: 'pinia.svg', text: 'pinia', color: getRandomColor(), url: 'https://pinia.web3doc.top/' },
    {
      textIcon: '🎨',
      text: 'mitt',
      color: getRandomColor(),
      url: 'https://gitcode.com/gh_mirrors/mi/mitt/overview?utm_source=highuv_users_article_gitcode&index=top&type=card&&isLogin=null'
    },
    { textIcon: 'Editor', text: '@wangeditor/editor', color: getRandomColor(), url: 'https://www.wangeditor.com/' },
    { textIcon: 'Editor', text: '@wangeditor/editor-for-vue', color: getRandomColor(), url: 'https://www.wangeditor.com/' },
    { textIcon: 'Editor', text: '@kangc/v-md-editor', color: getRandomColor(), url: 'https://code-farmer-i.github.io/vue-markdown-editor/zh/quick-start.html' },
    {
      textIcon: 'Parser',
      text: 'body-parser',
      color: getRandomColor(),
      url: 'https://gitcode.com/gh_mirrors/bo/body-parser/overview?utm_source=artical_gitcode&index=top&type=card&webUrl&isLogin=1'
    },
    { textIcon: '', text: 'cors', color: getRandomColor(), url: 'https://blog.csdn.net/lph159/article/details/142377745' },
    { textIcon: '', text: 'dotenv', color: getRandomColor(), url: 'https://www.npmjs.com/package/dotenv' },
    { textIcon: '', text: 'ip2region', color: getRandomColor(), url: 'https://github.com/lionsoul2014/ip2region' },
    { textIcon: '', text: 'jsencrypt', color: getRandomColor(), url: 'https://www.npmjs.com/package/jsencrypt' },
    { textIcon: '', text: 'multer', color: getRandomColor(), url: 'https://www.npmjs.com/package/multer' },
    { textIcon: '', text: 'nodemailer', color: getRandomColor(), url: 'https://nodemailer.com/' },
    { textIcon: 'SVG', text: 'svg-captcha', color: getRandomColor(), url: 'https://www.npmjs.com/package/svg-captcha' },
    { textIcon: '📊', text: 'xlsx', color: getRandomColor(), url: 'https://www.npmjs.com/package/xlsx' },
    { textIcon: '📊', text: 'xlsx-populate', color: getRandomColor(), url: 'https://github.com/dtjohnson/xlsx-populate' },
    { img: 'echarts.png', text: 'echarts', color: getRandomColor(), url: 'https://echarts.apache.org/zh/index.html' },
    { textIcon: 'PDF', text: 'pdfjs-dist', color: getRandomColor(), url: 'https://mozilla.github.io/pdf.js/' },
    { textIcon: '', text: 'crypto-js', color: getRandomColor(), url: 'https://cryptojs.gitbook.io/' },
    { textIcon: 'Cookie', text: 'js-cookie', color: getRandomColor(), url: 'https://www.npmjs.com/package/js-cookie' },
    { textIcon: 'RSA', text: 'node-rsa', color: getRandomColor(), url: 'https://www.npmjs.com/package/node-rsa' }
  ],
  visitList: [],
  visitColumns: isMobi.value ? mobileColums : pcColums,
  visitLoading: false,
  blogVisitTotal: {
    today: 0,
    yeasterday: 0,
    currentMonth: 0,
    sum: 0
  },
  monthTotalVisityDate: moment().format('YYYY-MM'),
  visitType: '2',
  visitTypes: [
    { key: '1', title: '全量（近两年）' },
    { key: '2', title: '近半年' },
    { key: '3', title: '近一月' },
  ],
  blogVisitLoading: false,
  defaultHobbyList: [
    { img: hobbyTravel1, name: '山水风光' },
    { img: hobbyTravel2, name: '瑞士湖景' },
    { img: hobbyTravel3, name: '山川壮丽' },
    { img: hobbyTravel4, name: '湖光山色' }
  ],
  hobbyList: [],
  labelList: [],
  isDark: store.isDark
});

const getNameByUrl = (url: string) => {
  if (!url) return '';
  return url.split('/').pop()?.split('.')[0].split('_')[1] || '';
};

if (store.projectConfig.hobbys) {
  state.hobbyList = store.projectConfig.hobbys.split(',').map((item: string) => {
    return {
      img: item,
      name: getNameByUrl(item)
    };
  });
} else {
  state.hobbyList = (state as any).defaultHobbyList;
}

// 访问统计
const getBlogVisitFn = () => {
  state.blogVisitLoading = true;
  getBlogVisit()
    .then((res: any) => {
      if (res.code === 200) {
        state.blogVisitTotal = res.data;
      }
    })
    .finally(() => {
      state.blogVisitLoading = false;
    });
};

const handleVisitTypeChange = () => {
  // visitType 1: 近两年 2：近半年 近一月
  monthTotalRef.value.handleVisitTypeChange(state.visitType);
}

// 最新访问记录
const getLatestVisitFn = () => {
  state.visitList = [];
  state.visitLoading = true;
  getLatestVisit({ type: 1, page: 1, size: 5 })
    .then((res: any) => {
      if (res.code === 200) {
        state.visitList = res.data.map((item: VisitItem) => {
          return {
            ...item,
            browser: item.browser ? item.browser.split('/')[0] : item.browser
          };
        });
      }
    })
    .finally(() => {
      state.visitLoading = false;
    });
};

// 刷新访问记录
const refreshvisit = (handle = false) => {
  getBlogVisitFn();
  getLatestVisitFn();
  if (handle) {
    nextTick(() => {
      monthTotalRef.value.getBlogMonthVisitFn();
      mapRef.value.getBlogVisitListFn();
    });
  }
};

// 初始化
refreshvisit();

// 点击更多 访问记录
const handleMore = () => {
  window.open(getBackstageurl() + '/logs/blog-visit', '_blank');
};

// 点击简历
const handleViewJian = () => {
  router.push({
    path: '/about/introduce'
  });
};

// 点击技能
const handleToSkill = (url: string) => {
  if (url) window.open(url, '_blank');
};

onMounted(() => {
});

onUpdated(() => {
});

watch(
  () => isMobi.value,
  n => {
    state.visitColumns = n ? mobileColums : pcColums;
  }
);

watch(
  () => store.isDark,
  n => {
    state.isDark = n;
  }
);
</script>

<style lang="scss" scoped>
.avatar-saying-wrap {
  width: 100%;
  height: 200px;
  display: flex;
  justify-content: center;
  align-items: center;
  .avatar-wrap {
    width: 200px;
    height: 200px;
    margin: 0 10px;
    .bg-wrap {
      position: relative;
      width: 100%;
      height: 100%;
      .line-rote {
        position: absolute;
        top: 15px;
        right: 15px;
        width: 170px;
        height: 170px;
        border-radius: 50%;
        overflow: hidden;
        display: flex;
        justify-content: center;
        align-items: center;
        border: 5px solid #ffffff74;
      }
      .avatar-img {
        position: absolute;
        top: 20px;
        right: 20px;
        width: 160px;
        height: 160px;
        border-radius: 50%;
      }
    }
  }
  .saying-wrap {
    padding: 40px 0;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    .saying-text {
      padding: 2px 10px;
      border-radius: var(--border-radius-3);
      border-width: 1px;
      border-style: solid;
      // 不换行
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      font-size: 14px;
      color: var(--text-color);
      display: inline-block;
    }
  }
  .left0 {
    border-color: #1bc2c3;
    background-color: #1bc3c34e;
    span {
      color: #1bc2c3;
    }
  }
  .left1 {
    border-color: #5471e4;
    background-color: #5471e4;
    span {
      color: var(--text-color);
    }
  }
  .left2 {
    border-color: #2293ff;
    background-color: #2293ff4e;
    span {
      color: #2293ff;
    }
  }
  .left3 {
    border-color: #d94caf;
    background-color: #d94caf4e;
    span {
      color: #d94caf;
    }
  }
  .right0 {
    border-color: #f5a623;
    background-color: #f5a6234e;
    span {
      color: #f5a623;
    }
  }
  .right1 {
    border-color: #fa541c;
    background-color: #fa541c;
    span {
      color: var(--text-color);
    }
  }
  .right2 {
    border-color: #29c5c6;
    background-color: #29c5c6;
    span {
      color: var(--text-color);
    }
  }
  .right3 {
    border-color: #68ca3c;
    background-color: #68ca3c4e;
    span {
      color: #68ca3c;
    }
  }
  .left-saying {
    align-items: flex-end;
    animation: upDown 3s ease-in-out 0s infinite normal none running;
  }
  .right-saying {
    align-items: flex-start;
    animation: upDown 3s ease-in-out 0s infinite normal none running;
  }
}
.info-wrap-1 {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  flex-wrap: wrap;

  .info-1-item {
    position: relative;
    background-color: var(--bg-content-color);
    margin: 10px 0;
    width: 446px;
    height: 200px;
    border-radius: var(--border-radius-2);
    box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.1);
    padding: 20px;
  }
  .me-wrap {
    background-color: #5098fe;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    .me-1 {
      font-size: 16px;
      color: var(--text-color);
    }
    .me-2 {
      margin: 20px 0;
      font-size: 24px;
      color: var(--text-color);
      display: flex;
      align-items: center;
    }
    .me-3 {
      font-size: 16px;
      color: var(--text-color);
      display: flex;
      align-items: center;
    }
    .me-4 {
      margin-top: 10px;
      height: 20px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      .kbn-chart {
        display: flex;
        align-items: center;
        margin-right: 20px;
        margin-top: 5px;
        img {
          width: 18px;
          height: 18px;
          margin-right: 5px;
        }
        span {
          font-size: 14px;
        }
      }
    }
    .name {
      margin-left: 10px;
      font-weight: bold;
      padding: 4px 8px;
      background: linear-gradient(to right, #8be4be, #e7cbaa);
    }
    .weizhi {
      position: absolute;
      right: 15px;
      animation: swing 1s ease-in-out infinite alternate;
      top: 15px;
    }
    .jianli {
      margin-left: 20px;
      // position: absolute;
      // right: 60px;
      animation: shan 1s ease-in-out infinite alternate;
      // top: 15px;
    }
  }
  .hobby-wrap {
    margin-left: 20px;
    border-radius: var(--border-radius-2);
    background-color: var(--bg-content-color);
    padding: 20px;
    flex: 1;
    height: 200px;
    box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.1);
    position: relative;
    .title {
      position: absolute;
      top: 10px;
      left: 20px;
      height: 20px;
      line-height: 20px;
      color: var(--text-color);
    }
    .hobby-item-item {
      width: 100%;
      height: 100%;
      position: relative;
      .text {
        position: absolute;
        top: 5px;
        right: 5px;
        z-index: 9;
        // transform: translate(-50%, -50%);
        font-size: 12px;
        color: #fff;
        background-color: #5098fe5b;
        border-radius: var(--border-radius-2);
        border: 1px solid #fff;
        padding: 4px 8px;
      }
    }
  }
}

.info-wrap-2 {
  margin-top: 10px;
  display: flex;
  .visit-wrap {
    height: 200px !important;
    height: 100%;
    background-color: var(--bg-content-color);
    padding: 20px;
    border-radius: var(--border-radius-2);
    width: 300px;
    box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.1);
    .title {
      margin-bottom: 10px;
    }
    .visit-item-wrap {
      background-color: var(--bg-content-color);
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      padding: 0 15px;
      border-radius: var(--border-radius-2);
      .visit-item {
        width: 48%;
        margin: 10px 0;
      }
      .visit-item-title {
        font-size: 12px;
        color: var(--text-color);
        margin-bottom: 8px;
      }
      .visit-item-num {
        font-size: 28px;
        color: var(--text-color);
        font-weight: 500;
        font-family: 'DSDIGI';
      }
    }
  }
  .site-wrap {
    flex: 1;
    padding: 20px;
    overflow: hidden;
    position: relative;
    background-color: var(--bg-content-color);
    padding: 20px;
    border-radius: var(--border-radius-2);
    box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.1);
    margin-left: 20px;
    .run-wrap {
      position: absolute;
      top: -60px;
      right: 10px;
      display: flex;
      align-items: flex-end;
      .time-wrap {
        width: 60px;
        height: 120px;
        padding: 60px 0 0 0;
        animation: swing 1.3s ease-in-out infinite alternate;
        display: flex;
        .time-24 {
          width: 60px;
          height: 60px;
        }
      }
      .text {
        height: 60px;
        line-height: 80px;
        font-weight: 600;
      }
      .run {
        margin-right: 20px;
      }
      .day {
        margin-left: 20px;
      }
    }
    .before {
      display: block;
      transition: all 0.8s ease-in-out;
      .tltle {
        color: var(--text-color);
        margin-bottom: 10px;
        .running-time {
          font-size: 12px;
          color: #28c3c3;
          margin-left: 5px;
        }
      }
      .content {
        padding: 20px 0;
        line-height: 24px;
        color: var(--text-color);
        text-indent: 28px;
        font-size: 14px;
        height: 126px;
        span {
          color: var(--theme-color);
        }
      }
      .scrolling-text-wrap {
        width: 100%;
        padding: 4px;
        position: absolute;
        bottom: 10px;
        left: 0;
        overflow: hidden;
        background-color: #111;
        background-image: radial-gradient(transparent 1px, #444 1px);
        background-size: 2px 2px;
        backdrop-filter: saturate(50%) blur(2px);
        .scrolling-text {
          font-size: 13px;
          white-space: nowrap;
          display: inline-block;
          padding-left: 100%;
          color: var(--theme-color);
          animation: scrollText 20s linear infinite;
        }
      }
    }
    .background {
      display: none;
      transition: all 0.8s ease-in-out;
      overflow-y: auto;
      width: 100%;
      height: 100%;
      .title {
        color: var(--text-color);
        margin-bottom: 10px;
      }
      .back-wrap {
        display: flex;
        flex-wrap: wrap;
        .jishu-item {
          padding: 4px 8px;
          border-radius: var(--border-radius-3);
          margin: 5px;
          border: 1px solid var(--text-color);
          display: flex;
          align-items: center;
          span {
            font-size: 12px;
            color: #fff;
            margin-left: 5px;
          }
        }
      }
    }
  }
}
.my-label-wrap {
  min-height: 312px;
  margin-top: 20px;
  background-color: var(--bg-content-color);
  padding: 20px;
  border-radius: var(--border-radius-2);
  box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.1);
  .title {
    color: var(--text-color);
    margin-bottom: 10px;
  }
  .content-wrap {
    display: flex;
    flex-wrap: wrap;
    height: calc(100% - 34px);
    border-radius: var(--border-radius-2);
    overflow: hidden;
    .my-label-item {
      margin: 7px;
      color: #fff;
      display: flex;
      align-items: center;
      border-radius: var(--border-radius-3);
      overflow: hidden;
      height: 24px;
      transition: all 0.3s ease;
      &:hover {
        transform: scale(1.1);
      }
      .icon-wrap,
      .lable {
        display: inline-block;
      }
      .icon-wrap {
        height: 100%;
        padding: 4px 6px 4px 8px;
        background-color: transparent;
        display: flex;
        align-items: center;
        border-right: 1px solid var(--border-color);
        color: var(--theme-color);
        font-weight: 600;
      }
      .lable {
        height: 100%;
        // padding: 4px 10px 4px 6px;
        font-size: 15px;
        line-height: 13px;
      }
    }
  }
}

.my-label {
  .content-wrap {
    height: 278px;
    .empty {
      height: 278px !important;
    }
  }
}
.visity-map-wrap {
  margin-top: 20px;
  width: 100%;
  height: 600px;
  background-color: var(--bg-content-color);
  border-radius: var(--border-radius-2);
  box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.1);
  position: relative;
  .title {
    position: absolute;
    top: 20px;
    left: 20px;
    height: 30px;
    line-height: 30px;
    color: var(--text-color);
    color: var(--text-color);
    margin-bottom: 10px;
  }
}
.visity-month-totao-wrap {
  margin-top: 20px;
  width: 100%;
  height: 312px;
  background-color: var(--bg-content-color);
  border-radius: var(--border-radius-2);
  box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.1);
  padding-top: 60px;
  position: relative;
  .title {
    position: absolute;
    top: 20px;
    left: 20px;
    height: 30px;
    line-height: 30px;
    color: var(--text-color);
    color: var(--text-color);
    margin-bottom: 10px;
  }
}

.title {
  font-size: 20px;
  display: inline-block;
  &::after {
    content: '';
    display: block;
    height: 2px;
    background-color: var(--theme-color);
    margin-top: 2px;
    margin-left: auto;
    margin-right: auto;
  }
}
.m-page-container-wrap {
  .avatar-wrap {
    width: 100px !important;
    height: 100px !important;
    .avatar-img {
      width: 60px !important;
      height: 60px !important;
      top: 50% !important;
      right: 50% !important;
      transform: translate(50%, -50%);
      z-index: 99;
    }
  }
  .saying-text {
    font-size: 12px !important;
    padding: 2px 4px !important;
  }
  .info-1-item {
    width: 100% !important;
  }
  .info-wrap-2 {
    flex-direction: column !important;
  }
  .visit-wrap {
    width: 100% !important;
    margin-left: 0px !important;
  }
  .site-wrap {
    margin-top: 20px;
    margin-left: 0px !important;
    padding-bottom: 40px !important;
    .content {
      padding: 10px 0 !important;
    }
  }
  .hobby-wrap {
    margin-left: 0px !important;
    height: 54vw !important;
  }
  .visity-map-wrap {
    height: 300px !important;
  }
}

@keyframes upDown {
  0% {
    transform: translateY(8px);
  }
  50% {
    transform: translateY(-8px);
  }
  100% {
    transform: translateY(8px);
  }
}

@keyframes rotate {
  to {
    transform: rotate(360deg);
  }
}

@keyframes scrollText {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-100%);
  }
}
@keyframes swing {
  0% {
    transform: rotate(18deg);
  }
  100% {
    transform: rotate(-18deg);
  }
}

@keyframes shan {
  0% {
    opacity: 1;
  }
  25% {
    opacity: 0.75;
  }
  50% {
    opacity: 0;
  }
  75% {
    opacity: 0.75;
  }
  100% {
    opacity: 1;
  }
}
@keyframes changeColor {
  0% {
    filter: hue-rotate(180deg);
  }

  100% {
    filter: hue-rotate(360deg);
  }
}
</style>

<style lang="scss">
.dark {
  .me-wrap {
    background-color: #5098fe41 !important;
  }
}
.m-page-container-wrap {
  .title {
    font-size: 18px !important;
  }
  .el-table__body {
    font-size: 12px !important;
    .el-table__cell {
      div {
        padding: 0 4px !important;
      }
    }
  }
}
.hobby-wrap {
  .el-carousel {
    width: 100% !important;
    height: calc(100% - 30px) !important;
  }
  .el-carousel__container {
    width: 100% !important;
    height: 100% !important;
  }
  .el-carousel__indicators {
    bottom: -0px;
    .el-carousel__indicator {
      padding: 3px !important;
      .el-carousel__button {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background-color: var(--theme-color);
      }
    }
  }
}
</style>
