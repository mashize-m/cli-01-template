<template>
  <el-pagination
    :total="total"
    :page-size="internalPigeSize.size"
    :current-page="internalPigeSize.page"
    v-bind="mergedOptions"
    @size-change="sizeChange"
    @current-change="pageChange"
  />
</template>

<script>
export default {
  name: 'Pagination',
  props: {
    // 总条数
    total: {
      type: Number,
      default: 0
    },
    // 分页配置对象
    value: {
      type: Object,
      default: () => ({
        page: 1,
        size: 10
      }),
      validator: function(value) {
        return value && typeof value.page === 'number' && typeof value.size === 'number'
      }
    },
    // 对齐方式
    placement: {
      type: String,
      default: 'right',
      validator: function(value) {
        return ['left', 'center', 'right'].includes(value)
      }
    },
    // 预设方案
    plan: {
      type: String,
      default: 'base',
      validator: function(value) {
        return ['base', 'small', 'total', 'pageSizes', 'jump', 'all'].includes(value)
      }
    },
    // 自定义分页选项
    paginationOptions: {
      type: Object,
      default: () => ({})
    }
  },
  
  data() {
    return {
      // 内部维护的分页数据
      internalPigeSize: {
        page: this.value.page || 1,
        size: this.value.size || 10
      },
      // 预设方案配置
      presetPlans: {
        base: {
          layout: 'prev, pager, next'
        },
        small: {
          pagerCount: 5,
          size: 'small',
          layout: 'prev, pager, next'
        },
        total: {
          layout: 'total, prev, pager, next'
        },
        pageSizes: {
          pageSizes: [10, 20, 30, 50, 100],
          layout: 'sizes, prev, pager, next'
        },
        jump: {
          layout: 'prev, pager, next, jumper'
        },
        all: {
          pageSizes: [10, 20, 30, 50, 100],
          layout: 'total, sizes, prev, pager, next, jumper'
        }
      }
    }
  },
  
  computed: {
    // 合并预设方案和自定义选项
    mergedOptions() {
      const preset = this.presetPlans[this.plan] || this.presetPlans.base
      // 深度合并预设选项和自定义选项，自定义选项优先级更高
      const baseOptions = {
        ...preset,
        ...this.paginationOptions
      }
      
      // 根据 placement 添加相应的样式
      let justifyContentStyle = ''
      switch (this.placement) {
        case 'left':
          justifyContentStyle = 'flex-start'
          break
        case 'center':
          justifyContentStyle = 'center'
          break
        case 'right':
        default:
          justifyContentStyle = 'flex-end'
          break
      }

      // 如果 paginationOptions 中有 style 属性，则合并样式
      if (baseOptions.style) {
        baseOptions.style = {
          ...baseOptions.style,
          'justify-content': justifyContentStyle
        }
      } else {
        baseOptions.style = {
          'justify-content': justifyContentStyle
        }
      }

      return baseOptions
    }
  },
  
  watch: {
    // 监听父组件传入的 value 变化
    value: {
      handler(newVal) {
        if (newVal && newVal.page !== undefined && newVal.size !== undefined) {
          this.internalPigeSize.page = newVal.page
          this.internalPigeSize.size = newVal.size
        }
      },
      deep: true,
      immediate: true
    },
    
    // 监听内部数据变化，通知父组件
    internalPigeSize: {
      handler(newVal) {
        this.$emit('input', { ...newVal })
      },
      deep: true
    }
  },
  
  methods: {
    // 每页条数改变
    sizeChange(size) {
      this.internalPigeSize.size = size
      this.internalPigeSize.page = 1 // 改变条数时重置到第一页
      this.$emit('size-change', size)
    },
    
    // 当前页改变
    pageChange(page) {
      this.internalPigeSize.page = page
      this.$emit('current-change', page)
    },
    
    // 重置到第一页
    resetToFirstPage() {
      this.internalPigeSize.page = 1
    },
    
    // 获取当前分页信息
    getPaginationInfo() {
      return { ...this.internalPigeSize }
    },
    
    // 设置分页信息
    setPaginationInfo(page, size) {
      if (page !== undefined) {
        this.internalPigeSize.page = page
      }
      if (size !== undefined) {
        this.internalPigeSize.size = size
      }
    }
  }
}
</script>

<style scoped lang="less"></style>