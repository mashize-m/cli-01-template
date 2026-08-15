# 公用组件只做展示用，业务逻辑外层处理

# 使用说明

```vue
<Table :data="data" :columnConfig="columnConfig" :tableOptions="tableOptions" class="table" ref="tableRef">
  <template #buttons="{ row }">
    <el-button type="primary">{{ row.name }}</el-button>
    <el-button type="primary">{{ row.name }}</el-button>
  </template>
</Table>

<script>
import Table from '@/components/ElTable/Table.vue';
import { ref, watch } from "vue"
const tableRef = ref()
const data = ref([])
const columnConfig: any = [
  { type: 'selection', width: '50' },
  { type: 'index', label: '序号', width: '80' },
  { prop: 'date', label: 'Date', width: '150' },
  { prop: 'name', label: 'Name', width: '120' },
  { prop: 'state', label: 'State', },
  { prop: 'city', label: 'City', },
  { prop: 'address', label: 'Address', showOverflowTooltip: true },
  { prop: 'zip', label: 'Zip' },
  { slot: 'buttons', label: '操作' }
]
const tableOptions = {
  height: 'calc(100vh - 160px)'
}
const getTableData = async (piges = pigeSize.value) => {
  const res = await readRoleListByMenu(props.currentParams.currentId, piges)
  data.value = res.data
  total.value = res.total
  return res.data
}

import { onMounted } from "vue"
onMounted(async () => {
  await getTableData()
})
</script>

<style scoped lang="less">
.table {
  margin: 10px 0;
}
</style>
```
