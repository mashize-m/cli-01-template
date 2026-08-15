<template>
  <el-table
    :data="tableData"
    style="width: 100%"
    v-bind="tableOptions"
    @selection-change="selectChange"
  >
    <template v-for="(column, index) in columnConfig">
      <!-- 对于有插槽的列 -->
      <el-table-column v-if="column.slot" :key="index" v-bind="_columnRemoveSlot(column)">
        <template slot-scope="scope">
          <slot :name="column.slot" v-bind="{ row: scope.row }"></slot>
        </template>
      </el-table-column>

      <!-- 对于没有插槽的普通列 -->
      <el-table-column v-else :key="index" v-bind="column" />
    </template>
  </el-table>
</template>

<script>
export default {
  name: 'Table',
  props: {
    // 表格数据
    data: {
      type: Array,
      default: () => []
    },
    // 表格列配置
    columnConfig: {
      type: Array,
      default: () => [],
      required: true
    },
    // ElementUI Table 的配置选项
    tableOptions: {
      type: Object,
      default: () => ({height: '100%',})
    }
  },

  data() {
    return {
      // 选中的行数据
      selectedRows: []
    }
  },

  computed: {
    // 处理表格数据，确保是响应式数组
    tableData() {
      return Array.isArray(this.data) ? this.data : []
    }
  },

  methods: {
    // 从列配置中移除 slot 属性（因为 slot 不是 el-table-column 的属性）
    _columnRemoveSlot(column) {
      const { slot, ...rest } = column
      return rest
    },
    // 选择变化事件处理
    selectChange(selection) {
      this.selectedRows = selection
    },

    // 获取选中的行
    getSelectedRows() {
      return this.selectedRows
    },

    // 清空选中
    clearSelection() {
      this.selectedRows = []
      this.$nextTick(() => {
        const table = this.$refs.elTable
        if (table && table.clearSelection) {
          table.clearSelection()
        }
      })
    },
    // 获取表格数据
    getTableData() {
      return this.tableData
    }
  }
}
</script>

<style scoped>
/* 可以添加自定义样式 */
</style>