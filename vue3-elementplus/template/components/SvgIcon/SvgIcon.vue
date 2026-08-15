<template>
  <svg class="svg-icon" aria-hidden="true" :style="svgStyle">
    <use :xlink:href="iconName" />
  </svg>
</template>


<script setup lang="ts" name="SvgIcon">
import { computed } from 'vue'

interface Props {
  icon: string
  size?: string | number
  color?: string          // 默认颜色
  activeColor?: string    // 激活时的颜色
  active?: boolean        // 是否激活
}

const props = withDefaults(defineProps<Props>(), {
  color: '#303133',
  size: '1em',
  activeColor: '#40c8a0',
  active: false
})

// 监听 model 变化，更新颜色
const currentColor = computed(() => {
  return props.active ? props.activeColor : props.color
})

// 图标在 iconfont 中的名字
const iconName = computed(() => {
  return `#${props.icon}`;
})

// SVG 样式
const svgStyle = computed(() => {
  const size = typeof props.size === 'number' ? `${props.size}px` : props.size

  return {
    width: size,
    height: size,
    fill: currentColor.value,
    '--svg-icon-color': currentColor.value
  }
})
</script>


<style scoped>
.svg-icon {
  display: inline-block;
  vertical-align: middle;
  overflow: hidden;
  fill: var(--svg-icon-color, currentColor);
  transition: fill 0.3s ease;
}

.svg-icon:hover {
  cursor: pointer;
}
</style>
