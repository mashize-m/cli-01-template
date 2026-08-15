# 公用组件只做展示用，业务逻辑外层处理

# 使用说明

```vue
<Dialog
  v-model="dialogVisible"
  :dialogOptions="dialogOptions"
  :height="scrollbarHeight"
  @cancle="cancle"
  @confirm="confirm"
>
  <Tree plan="select" :data="data" :treeOptions="treeOptions" ref="treeRef"></Tree>
</Dialog>

<script>
import { ref, computed } from "vue"
import Dialog from "@/components/ElDialog/Dialog.vue"

const dialogVisible = ref(false)
const dialogOptions = ref({
  title: "添加部门",
  width: "50%"
})
const scrollbarHeight = computed(() => `500px`)
const cancle = () => {
  dialogVisible.value = false
}
const confirm = () => {
  const checkList = treeRef.value.getCheckedNodes()
  const deptList = []
  if (checkList.length !== 0) {
    checkList.forEach(item => {
      deptList.push({ id: item.id, name: item.label })
    })
  }
  formRef.value.formData.deptIds = deptList
  keepTagsWithDept()
  cancle()
}
</script>
```
