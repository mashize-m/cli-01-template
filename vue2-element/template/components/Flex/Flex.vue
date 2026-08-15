<template>
  <div class="wrapper" :style="{ flexDirection: direction, gap: gap }">
    <slot></slot>
  </div>
</template>

<script>
export default {
  name: 'Flex',
  props: {
    direction: {
      type: String,
      default: 'row',
      validator: function(value) {
        return ['row', 'column', 'row-reverse', 'column-reverse'].includes(value)
      }
    },
    gap: {
      type: String,
      default: '0'
    }
  }
}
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
