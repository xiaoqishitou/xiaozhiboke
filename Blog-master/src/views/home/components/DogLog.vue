<!--
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2025-10-13 23:02:20
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2026-01-12 15:39:53
 * @FilePath: /BLOG/src/views/home/comments/DogLog.vue
-->
<template>
  <div class="tiangou-log-wrap" v-loading="loading">
    <div class="slider-title">
      (❁´◡`❁) 舔狗日记
      <div class="mac-style"></div>
    </div>
    <div class="content-wrap">
      <div class="content text">{{ dog }}</div>
    </div>
    <div class="buttom-btn pointer kbn-custom" data-tip="换一个舔(❁´◡`❁)？" @click="getDog()">换一个舔(❁´◡`❁)？</div>
  </div>
</template>

<script lang="ts" setup>
import { getDoglog } from '@/api/common'
import { ref } from 'vue';

const loading = ref(false)
const dog = ref('你跟他已经醒了吧？我今天捡垃圾挣了一百多，明天给你打过去。你快点休息吧，我明天叫你起床给你点外卖、买烟、给你点你最喜欢的奶茶。晚上我会继续去摆地摊的，你不用担心我烦你床只有那么大睡不下三个，你要好好照顾好自己，不要让他抢你被子，我永远爱你')
// 舔狗日记
const getDog = () => {
  loading.value = true;
  getDoglog().then(res => {
    dog.value = res.data;
  }).finally(() => {
    loading.value = false;
  });
};
getDog();
</script>

<style lang="scss" scoped>
.tiangou-log-wrap {
  margin-top: 20px;
  background-color: #fff;
  .content-wrap {
    padding: 20px;
    .content {
      color: #222;
      line-height: 32px;
      border: 1px solid #d3d5db;
      padding: 15px;
      background: #f2f6fc;
      border-bottom-left-radius: 15px 225px;
      border-bottom-right-radius: 20px 205px;
      border-top-left-radius: 28px 125px;
      border-top-right-radius: 100px 30px;
    }
  }
  .buttom-btn {
    padding-bottom: 20px;
    text-align: center;
    color: #222;
  }
}
</style>
