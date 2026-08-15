<template>
  <div class="flex-item">
    <slot></slot>
  </div>
</template>

<script>
export default {
  name: 'FlexItem'
}
</script>

<style scoped lang="less">
.flex-item {
  width: 100%;
  height: 100%;
  min-height: 0;
  flex: 1;
  overflow: auto;
}
</style>
