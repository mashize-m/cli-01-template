# 公用组件只做展示用，业务逻辑外层处理

# 使用说明

```html
<Pagination :total="total" v-model="pigeSize" plan="all"></Pagination>

<script>
  import Pagination from "@/components/ElPagination/Pagination.vue"
  import { ref, watch } from "vue"
  const total = ref(1)
  const pigeSize = ref({
    page: 1,
    size: 10
  })

  watch(
    () => pigeSize.value,
    newVal => {
      console.log("pigeSize changed:", newVal)
      // 调用重新获取数据的方法
    },
    { deep: true }
  )
</script>
```
