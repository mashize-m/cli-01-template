# 公用组件只做展示用，业务逻辑外层处理

## 使用说明

```vue
<template>
  <div class="page">
    <Table
      :data="tableData"
      :column-config="columnConfig"
      :table-options="tableOptions"
      class="table"
      ref="tableRef"
    >
      <template #buttons="{ row }">
        <el-button type="primary" @click="edit(row)">编辑1</el-button>
        <el-button type="danger" @click="remove(row)">删除2</el-button>
      </template>
    </Table>
  </div>
</template>

<script>
import Table from './ElTable/Table.vue'
export default {
  name: 'comp',
  components: {
    Table
  },
  data() {
    return {
      tableData: [
        { date: '2016-05-01', name: '王小虎', state: '上海', city: '普陀区', address: '上海市普陀区金沙江路 1519 弄', zip: '200333'},
        { date: '2016-05-03', name: '王小虎', state: '上海', city: '普陀区', address: '上海市普陀区金沙江路 1516 弄', zip: '200333'}
      ],
      columnConfig: [
        { type: 'selection', width: '50' },
        { type: 'index', label: '序号', width: '80' },
        { prop: 'date', label: '日期' },
        { prop: 'name', label: '姓名' },
        { prop: 'state', label: '省份' },
        { prop: 'city', label: '城市' },
        { prop: 'address', label: '地址', showOverflowTooltip: true },
        { prop: 'zip', label: '邮编' },
        { slot: 'buttons', label: '操作', width: '200' }
      ],
      tableOptions: {
        height: 'calc(100vh - 160px)'
        // 其他 ElementUI Table 支持的属性
        // 如: size, fit, highlight-current-row 等
      }
    }
  },
  methods: {
    // 编辑操作
    edit(row) {
      console.log('编辑行:', row)
      this.$message.success(`编辑 ${row.name}`)
    },
    // 删除操作
    async remove(row) {
      console.log('删除行:', row)
      try {
        await this.$confirm('是否确认删除?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消'
        })
        // 发起删除操作
        this.$message.success('删除成功')
      } catch (error) {
        if (error === 'cancel') {
          this.$message.info('已取消操作')
        } else {
          this.$message.error('删除失败')
        }
      }
    }
  }
}
</script>

<style scoped lang="less">
</style>
```