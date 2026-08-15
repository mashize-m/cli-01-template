<template>
  <div class="between">
    <div class="left">
      <slot name="left"></slot>
    </div>
    <div class="right">
      <slot name="right"></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Between'
}
</script>

<style scoped lang="less">
.between {
  width: 100%;
  // height: 100%;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
