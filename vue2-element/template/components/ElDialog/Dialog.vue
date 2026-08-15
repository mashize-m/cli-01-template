<template>
  <div class="dialog">
    <el-dialog :visible.sync="dialogVisible" v-bind="dialogOptions" @open="openHandle" @close="closeHandle">
      <el-scrollbar :style="{ height: height }">
        <slot></slot>
      </el-scrollbar>

      <template v-slot:footer>
        <slot name="footer">
          <el-button @click="cancel">取 消</el-button>
          <el-button type="primary" @click="confirm">确 定</el-button>
        </slot>
      </template>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'Dialog',
  props: {
    value: {
      type: Boolean,
      default: false
    },
    dialogOptions: {
      type: Object,
      default: () => ({})
    },
    height: {
      type: String,
      default: '400px'
    }
  },
  data() {
    return {
      dialogVisible: this.value
    }
  },
  watch: {
    value(newVal) {
      this.dialogVisible = newVal
    },
    dialogVisible(newVal) {
      this.$emit('input', newVal)
    }
  },
  methods: {
    openHandle() {
      this.$emit('open')
    },
    closeHandle() {
      this.$emit('close')
    },
    cancel() {
      this.$emit('cancel')
    },
    confirm() {
      this.$emit('confirm')
    }
  }
}
</script>

<style scoped lang="less">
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