<!--
 * @Description: VueUse 功能演示组件
 * @Creater: snows_l snows_l@163.com
 * @Date: 2022-12-30 10:41:38
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2026-04-07
 * @FilePath: /my-vue3-vite-app/src/components/home.vue
-->
<template>
  <div ref="target">当前鼠标的位置:{{ x }}-{{ y }}-是否在当前div之外{{ isOutside }}</div>
  <input type="text" v-model="form.value1" />
  <input type="text" v-model="form.value2" />
  <input type="text" v-model="form.value3" />
  <input type="text" v-model="form.value4" />
  <input type="text" v-model="form.forms.value" />
  <br />
  <button @click="currentFormData">当前的form数据</button>
</template>

<script setup lang="ts">
import { useActiveElement, useMouseInElement, useToString } from '@vueuse/core';
import { reactive, ref, watch } from 'vue';

const target = ref<HTMLDivElement | null>(null);

let number = ref<number>(2.0);
const str = useToString(number);

const { x, y, isOutside } = useMouseInElement(target);
let num = ref<number>(0);
interface Form {
  value1: number;
  [propertyName: string]: any;
}
let form = reactive<Form>({
  value1: 0,
  value2: 1,
  value3: 2,
  value4: 3,
  forms: {
    value: 9
  }
});

const currentFormData = () => {
  // currentFormData - 展示当前表单数据
};
const activeElement = useActiveElement();
watch(activeElement, el => {
  // focus changed
});

watch(
  () => form.value1,
  function (news, oldvalue) {
    // value1 changed
  }
);

watch(
  () => form.forms.value,
  function (news, oldvalue) {
    // forms.value changed
  },
  {
    immediate: true
  }
);
</script>

<style></style>
