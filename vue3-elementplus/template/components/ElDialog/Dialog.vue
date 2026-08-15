<template>
  <div class="dialog">
    <el-dialog v-model="dialogVisible" v-bind="dialogOptions" @open="openDialog" @close="closeDialog">
      <el-scrollbar :height="height">
        <slot></slot>
      </el-scrollbar>
      <template #footer>
        <slot name="footer">
          <el-button @click="emits('cancle')">取 消</el-button>
          <el-button type="primary" @click="emits('confirm')">确 定</el-button>
        </slot>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts" name="Dialog">
defineProps(["dialogOptions", "height"])

const dialogVisible = defineModel<boolean>()
const openDialog = () => {
  dialogVisible.value = true
}
const closeDialog = () => {
  dialogVisible.value = false
}
const emits = defineEmits(["cancle", "confirm"])
</script>

<style scoped>
.dialog {
  :deep(.el-dialog__header) {
    text-align: left;
  }

  :deep(.el-dialog__body) {
    box-sizing: border-box;
    padding: 10px 20px;
  }

  :deep(.el-dialog__footer) {
    box-sizing: border-box;
    padding: 10px 20px;
  }

  :deep(.el-scrollbar__view) {
    height: 100%;
  }
}
</style>
