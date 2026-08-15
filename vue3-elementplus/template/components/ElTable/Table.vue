<template>
  <el-table :data="data" style="width: 100%" height="100%" v-bind="tableOptions" @selection-change="selectChange">
    <el-table-column v-for="(column, index) in columnConfig" :key="index" v-bind="column">
      <template #default="scope" v-if="column.slot">
        <slot :name="column.slot" v-bind="{ row: scope.row }"></slot>
      </template>
    </el-table-column>
  </el-table>
</template>

<script setup lang="ts" name="Table">
import { ref } from 'vue'
// 定义 props
defineProps(['data', 'tableOptions', 'columnConfig'])
// 获取选中行数据
const selectRow = ref([])
const selectChange = (selection: any[]) => {
  selectRow.value = selection
}
const getSelectedRows = () => {
  return selectRow.value
}

// 暴露给父组件的方法
defineExpose({
  getSelectedRows,
})
</script>

<style scoped></style>
