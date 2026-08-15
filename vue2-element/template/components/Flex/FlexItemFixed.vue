<template>
  <div class="flex-item-fixed" :style="lengthProps">
    <slot></slot>
  </div>
</template>

<script>
export default {
  name: 'FlexItemFixed',
  props: {
    length: {
      type: [String, Number],
      default: '100px'
    }
  },
  computed: {
    lengthProps() {
      let length
      if (typeof this.length === 'undefined') {
        length = '100px'
      } else if (typeof this.length === 'number') {
        length = `${this.length}px`
      } else if (typeof this.length === 'string') {
        length = this.length
      }

      return {
        '--msz-fixed-length': length,
      }
    }
  }
}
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
