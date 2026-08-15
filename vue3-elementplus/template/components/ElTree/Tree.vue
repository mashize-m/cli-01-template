<template>
  <el-tree v-bind="mergedTreeOptions" :data="data" ref="treeRef" @node-click="nodeClick" @node-drop="dropSuccess">
    <template #default="{ node, data }">
      <slot name="tree-node" v-bind="{ node, nodeData: data }"></slot>
    </template>
  </el-tree>
</template>

<script setup lang="ts" name="Tree">
import { ref, computed } from "vue"
import type { TreeInstance } from "element-plus"
import type { ExtractPropTypes } from "vue"
import { treeProps } from "element-plus"

// 定义预设方案
interface Tree {
  [key: string]: any
}
const PRESET_PLANS = {
  base: {
    props: {
      children: "children",
      label: "label",
      disabled: "disabled"
    },
    nodeKey: "id"
  },
  select: {
    props: {
      children: "children",
      label: "label",
      disabled: "disabled"
    },
    nodeKey: "id",
    showCheckbox: true
  },
  lazy: {
    props: {
      children: "children",
      label: "label",
      disabled: "disabled"
    },
    nodeKey: "id",
    lazy: true
  },
  filter: {
    props: {
      children: "children",
      label: "label",
      disabled: "disabled"
    },
    nodeKey: "id",
    // 对树节点进行筛选时执行的方法， 返回 false 则表示这个节点会被隐藏
    filterNodeMethod: (value: string, data: Tree) => {
      if (!value) return true
      return data.label.includes(value)
    }
  },
  drag: {
    props: {
      children: "children",
      label: "label",
      disabled: "disabled"
    },
    nodeKey: "id",
    draggable: true,
    // 判断节点能否被拖拽. data中 dataType: "root" 不能被拖拽
    allowDrag: (draggingNode: any) => {
      return !draggingNode.data.dataType.includes("root")
    },
    // 拖拽时判定目标节点能否成为拖动目标位置。 false 拒绝。group是否为分组
    allowDrop: (draggingNode, dropNode, type) => {
      if (!dropNode.data.group) {
        return type !== "inner"
      } else {
        return true
      }
    }
  }
} as const

// 定义类型。
type PlanType = keyof typeof PRESET_PLANS
// 1. typeof PRESET_PLANS 获取对象类型
// {
//   base: { ... },
//   select: { ... },
//   lazy: { ... }
// }
// 2. keyof 操作符提取所有键名
// "base" | "select" | "lazy"
// 3. 最终 PlanType 等价于
// type PlanType = "base" | "select" | "lazy"
type TreeOptions = Partial<ExtractPropTypes<typeof treeProps>>

interface Props {
  data: any[]
  plan?: PlanType
  treeOptions?: TreeOptions
}

// 定义 props 并设置默认值
const props = defineProps<Props>()

// 合并预设方案和自定义选项
const mergedTreeOptions = computed(() => {
  const preset = PRESET_PLANS[props.plan] || PRESET_PLANS.base
  // 深度合并预设选项和自定义选项，自定义选项优先级更高
  return {
    ...preset,
    ...props.treeOptions,
    // 特殊处理 props，确保自定义的 props 与预设的 props 合并
    props: {
      ...preset.props,
      ...props.treeOptions.props
    }
  }
})
const treeRef = ref<TreeInstance>()
const getCheckedNodes = (leafOnly = false, includeHalfChecked = false) => {
  return treeRef.value!.getCheckedNodes(leafOnly, includeHalfChecked)
}
const getCheckedKeys = (leafOnly = false) => {
  return treeRef.value!.getCheckedKeys(leafOnly)
}
const setCheckedNodes = (nodes: any[], leafOnly = false) => {
  treeRef.value!.setCheckedNodes(nodes, leafOnly)
}
const setCheckedKeys = (keys: any[], leafOnly = false) => {
  treeRef.value!.setCheckedKeys(keys, leafOnly)
}
const resetChecked = () => {
  treeRef.value!.setCheckedKeys([], false)
}
const filterNode = value => {
  treeRef.value!.filter(value)
}

const emits = defineEmits(["node-click", "drop-success"])
const nodeClick = (data, node, TreeNode) => {
  emits("node-click", data, node, TreeNode)
}
const dropSuccess = (draggingNode, dropNode, dropType) => {
  // draggingNode : 拖拽的节点
  // dropNode : 放置的节点
  // dropType : 放置的类型：before、after、inner
  emits("drop-success", draggingNode, dropNode, dropType)
}
// 暴露给父组件的方法
defineExpose({
  getCheckedNodes,
  getCheckedKeys,
  setCheckedNodes,
  setCheckedKeys,
  resetChecked,
  filterNode
})
</script>

<style scoped lang="less">
.el-tree {
  width: 100%;
}
</style>
