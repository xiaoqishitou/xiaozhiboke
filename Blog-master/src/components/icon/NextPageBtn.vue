<!--
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2025-01-06 14:33:47
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-01-17 13:08:33
 * @FilePath: \BLOG\src\components\icon\NextPageBtn.vue
-->
<template>
  <img class="pre-btn" :style="{ width: `${props.size}px`, height: `${props.size}px` }" src="@/assets/images/icon/next.png" />
</template>

<script lang="ts" setup>
const props = defineProps({
  size: {
    type: [Number, String],
    default: 20
  }
});
</script>
<style lang="scss" scoped>
.container-wrap {
  width: 100%;
  height: 100%;
}
</style>
