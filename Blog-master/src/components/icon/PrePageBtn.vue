<!--
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2025-01-06 14:33:47
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-01-17 13:08:47
 * @FilePath: \BLOG\src\components\icon\PrePageBtn.vue
-->
<template>
  <img class="pre-btn" :style="{ width: `${props.size}px`, height: `${props.size}px` }" src="@/assets/images/icon/pre.png" />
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
