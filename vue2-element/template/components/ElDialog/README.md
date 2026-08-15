# 公用组件只做展示用，业务逻辑外层处理

# 使用说明

```vue
<template>
  <div class="page">
    <el-button @click="dialogVisible = true">打开对话框</el-button>
    <Dialog
      v-model="dialogVisible"
      :dialog-options="dialogOptions"
      :height="scrollbarHeight"
      @cancel="cancel"
      @confirm="confirm"
      @open="openHandle"
      @close="closeHandle"
    >
      <!-- 自定义内容 -->
      <div>对话框内容区域</div>
    </Dialog>
  </div>
</template>

<script>
import Dialog from './dialog/Dialog.vue'
export default {
  name: 'comp',
  components: {
    Dialog
  },

  data() {
    return {
      dialogVisible: false,
      dialogOptions: {
        title: '标题',
        width: '50%'
        // 其他 ElementUI Dialog 支持的属性
        // 如: top, modal, lock-scroll, custom-class 等
      },
      scrollbarHeight: '500px'
    }
  },
  methods: {
    cancel() {
      console.log('取消操作')
      this.dialogVisible = false
    },
    confirm() {
      console.log('确认操作:')
      // 处理业务逻辑
      this.dialogVisible = false
    },
    openHandle() {
      console.log('打开弹窗的回调')
    },
    closeHandle() {
      console.log('关闭弹窗的回调')
    }
  }
}
</script>

<style scoped lang="less">
</style>
```
