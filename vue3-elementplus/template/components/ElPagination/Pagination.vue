<template>
  <el-pagination :total="total" v-model:page-size="pigeSize.size" v-model:current-page="pigeSize.page"
    v-bind="mergedOptions" @size-change="sizeChange" @current-change="pageChange" />
</template>

<script setup lang="ts" name="Pagination">
// 定义预设方案
const PRESET_PLANS = {
  base: {
    layout: "prev, pager, next"
  },
  small: {
    pagerCount: 5,
    size: 'small',
    layout: "prev, pager, next"
  },
  total: {
    layout: "total, prev, pager, next"
  },
  pageSizes: {
    pageSizes: [10, 20, 30, 50, 100],
    layout: "sizes, prev, pager, next"
  },
  jump: {
    layout: "prev, pager, next, jumper"
  },
  all: {
    pageSizes: [10, 20, 30, 50, 100],
    layout: "total, sizes, prev, pager, next, jumper"
  }

} as const

// 定义 props
interface Props {
  total: number
  placement?: 'left' | 'center' | 'right'
  plan?: keyof typeof PRESET_PLANS
  paginationOptions?: Record<string, any>
}
const props = defineProps<Props>()
const pigeSize = defineModel<{ size: number, page: number }>()

// 合并预设方案和自定义选项
import { computed } from 'vue'
interface PaginationOptions {
  layout: string;
  pagerCount?: number;
  size?: string;
  pageSizes?: number[];
  style?: Record<string, any>;
  [key: string]: any;
}
const mergedOptions = computed(() => {
  const preset = PRESET_PLANS[props.plan] || PRESET_PLANS.base
  // 深度合并预设选项和自定义选项，自定义选项优先级更高
  const baseOptions = {
    ...preset,
    ...props.paginationOptions,
  } as PaginationOptions
  // 根据 placement 添加相应的样式
  let justifyContentStyle = ''
  switch (props.placement) {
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
})

const sizeChange = (size: number) => {
  pigeSize.value.size = size
}
const pageChange = (page: number) => {
  pigeSize.value.page = page
}

</script>

<style scoped></style>
