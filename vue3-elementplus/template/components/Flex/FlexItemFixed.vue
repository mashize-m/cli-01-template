<template>
  <div class="flex-item-fixed" :style="lengthProps">
    <slot></slot>
  </div>
</template>

<script setup lang="ts" name="FlexItemFixed">
import { computed } from 'vue'

// 定义 Props 类型
interface Props {
  length: string | number
}

const props = defineProps<Props>()

const lengthProps = computed(() => {
  let length
  if (typeof props.length === 'undefined') {
    length = '100px'
  } else if (typeof props.length === 'number') {
    length = `${props.length}px`
  } else if (typeof props.length === 'string') {
    length = props.length
  }

  return {
    '--msz-fixed-length': length,
  }
})
</script>

<style scoped lang="less">
.flex-item-fixed {
  flex: 0 0 var(--msz-fixed-length);
  width: 100%;
  height: 100%;
  overflow: auto;
  display: flex;
}
</style>
