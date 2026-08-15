# 公用组件只做展示用，业务逻辑外层处理

# 使用说明

```html
<Tree plan="select" :data="data" :treeOptions="treeOptions" ref="treeRef"></Tree>

<script>
  import Tree from "@/components/ElTree/Tree.vue"
  import { ref, watch } from "vue"
  const treeRef = ref()
  const treeOptions = ref({ checkStrictly: true })
  const data = ref([])
</script>
```
