<template>
  <svg class="svg-icon" aria-hidden="true" :style="svgStyle">
    <use :xlink:href="iconName" />
  </svg>
</template>

<script>
export default {
  name: 'SvgIcon',
  
  props: {
    // 图标名称（对应 iconfont.js 中的 symbol id）
    icon: {
      type: String,
      required: true
    },
    // 图标大小
    size: {
      type: [String, Number],
      default: '1em'
    },
    // 默认颜色
    color: {
      type: String,
      default: '#303133'
    },
    // 激活时的颜色
    activeColor: {
      type: String,
      default: '#40c8a0'
    },
    // 是否激活
    active: {
      type: Boolean,
      default: false
    }
  },
  
  computed: {
    // 计算当前颜色
    currentColor() {
      return this.active ? this.activeColor : this.color
    },
    
    // 图标在 iconfont 中的名字
    iconName() {
      return `#${this.icon}`
    },
    
    // SVG 样式
    svgStyle() {
      const size = typeof this.size === 'number' ? `${this.size}px` : this.size
      
      return {
        width: size,
        height: size,
        fill: this.currentColor,
        '--svg-icon-color': this.currentColor
      }
    }
  }
}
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