<template>
  <div class="wrapper" :style="{ flexDirection: direction, gap: gap }">
    <slot></slot>
  </div>
</template>

<script setup lang="ts" name="Flex">
// 定义 props
interface Props {
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse',
  gap?: string
}
const { direction, gap } = defineProps<Props>()
</script>

<style scoped lang="less">
.wrapper {
  width: 100%;
  height: 100%;
  min-height: 0;
  display: flex;
  box-sizing: border-box;
}
</style>
