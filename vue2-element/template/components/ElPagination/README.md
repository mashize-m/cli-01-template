# 公用组件只做展示用，业务逻辑外层处理

## 使用说明

```vue
<template>
  <div class="page">
    <Pagination 
      :total="total" 
      v-model="pigeSize" 
      plan="all" 
      placement="right"
      :paginationOptions="{}"
    />
  </div>
</template>

<script>
import Pagination  from './ElPagination/Pagination.vue'
export default {
  name: 'comp',
  components: {
    Pagination
  },

  data() {
    return {
      total: 100,
      pigeSize: {
        page: 1,
        size: 10
      }
    }
  },
  watch: {
    // 监听分页变化
    pigeSize: {
      handler(newVal) {
        console.log('分页变化:', newVal)
      },
      deep: true
    }
  },
  methods: {
  }
}
</script>

<style scoped lang="less">
</style>
```
