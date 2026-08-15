<template>
  <div>
    <!-- 如果使用了 tree-node 插槽 -->
    <el-tree
      v-if="hasTreeNodeSlot"
      v-bind="mergedTreeOptions"
      :data="treeData"
      ref="treeRef"
      @node-click="nodeClick"
      @node-drop="dropSuccess"
    >
      <!-- 使用自定义插槽 -->
      <template slot-scope="{ node, data }">
        <slot name="tree-node" v-bind="{ node, nodeData: data }"></slot>
      </template>
    </el-tree>

    <!-- 如果没有使用 tree-node 插槽 -->
    <el-tree
      v-else
      v-bind="mergedTreeOptions"
      :data="treeData"
      ref="treeRef"
      @node-click="nodeClick"
      @node-drop="dropSuccess"
    />
  </div>
</template>

<script>
export default {
  name: 'Tree',
  props: {
    // 树数据
    data: {
      type: Array,
      default: () => []
    },
    // 预设方案
    plan: {
      type: String,
      default: 'base',
      validator: function (value) {
        return ['base', 'select',  'filter', 'drag'].includes(value)
      }
    },
    // 自定义树选项
    treeOptions: {
      type: Object,
      default: () => ({})
    }
  },

  data() {
    return {
      // 预设方案配置
      presetPlans: {
        base: {
          props: {
            children: 'children',
            label: 'label',
            disabled: 'disabled'
          },
          nodeKey: 'id'
        },
        select: {
          props: {
            children: 'children',
            label: 'label',
            disabled: 'disabled'
          },
          nodeKey: 'id',
          showCheckbox: true
        },
        filter: {
          props: {
            children: 'children',
            label: 'label',
            disabled: 'disabled'
          },
          nodeKey: 'id',
          // 对树节点进行筛选时执行的方法，返回 false 则表示这个节点会被隐藏
          filterNodeMethod: (value, data) => {
            if (!value) return true
            return data.label && data.label.includes(value)
          }
        },
        drag: {
          props: {
            children: 'children',
            label: 'label',
            disabled: 'disabled'
          },
          nodeKey: 'id',
          draggable: true,
          // 判断节点能否被拖拽. data中 dataType: "root" 不能被拖拽
          allowDrag: draggingNode => {
            return !draggingNode.data.dataType || !draggingNode.data.dataType.includes('root')
          },
          // 拖拽时判定目标节点能否成为拖动目标位置。false 拒绝。group是否为分组
          allowDrop: (draggingNode, dropNode, type) => {
            if (!dropNode.data.group) {
              return type !== 'inner'
            } else {
              return true
            }
          }
        }
      }
    }
  },
  computed: {
    // 处理树数据，确保是响应式数组
    treeData() {
      return Array.isArray(this.data) ? this.data : []
    },
    // 合并预设方案和自定义选项
    mergedTreeOptions() {
      const preset = this.presetPlans[this.plan] || this.presetPlans.base

      // 深度合并预设选项和自定义选项，自定义选项优先级更高
      const merged = {
        ...preset,
        ...this.treeOptions
      }

      // 特殊处理 props，确保自定义的 props 与预设的 props 合并
      if (this.treeOptions.props) {
        merged.props = {
          ...preset.props,
          ...this.treeOptions.props
        }
      }

      return merged
    },
    // 检查是否使用了 tree-node 插槽
    hasTreeNodeSlot() {
      return !!this.$scopedSlots['tree-node']
    }
  },

  methods: {
    // 获取选中的节点
    /**
     * 获取选中的节点
     * @param leafOnly 是否只是叶子节点
     * @param includeHalfChecked 是否包含半选节点
     * @returns {Array} 选中的节点
     */
    getCheckedNodes(leafOnly = false, includeHalfChecked = false) {
      if (this.$refs.treeRef) {
        return this.$refs.treeRef.getCheckedNodes(leafOnly, includeHalfChecked)
      }
      return []
    },
    // 获取选中的键
    getCheckedKeys(leafOnly = false) {
      if (this.$refs.treeRef) {
        return this.$refs.treeRef.getCheckedKeys(leafOnly)
      }
      return []
    },
    // 设置选中的节点
    setCheckedNodes(nodes, leafOnly = false) {
      if (this.$refs.treeRef) {
        this.$refs.treeRef.setCheckedNodes(nodes, leafOnly)
      }
    },
    // 设置选中的键
    setCheckedKeys(keys, leafOnly = false) {
      if (this.$refs.treeRef) {
        this.$refs.treeRef.setCheckedKeys(keys, leafOnly)
      }
    },
    // 获取当前节点
    getCurrentNode() {
      if (this.$refs.treeRef) {
        return this.$refs.treeRef.getCurrentNode()
      }
      return null
    },
    // 设置当前节点
    setCurrentNode(node) {
      if (this.$refs.treeRef) {
        this.$refs.treeRef.setCurrentNode(node)
      }
    },
    // 设置当前节点键
    setCurrentKey(key) {
      if (this.$refs.treeRef) {
        this.$refs.treeRef.setCurrentKey(key)
      }
    },
    // 获取当前节点键
    getCurrentKey() {
      if (this.$refs.treeRef) {
        return this.$refs.treeRef.getCurrentKey()
      }
      return null
    },
    // 重置选中
    resetChecked() {
      if (this.$refs.treeRef) {
        this.$refs.treeRef.setCheckedKeys([], false)
      }
    },

    // 获取节点
    /**
     * 获取节点
     * @param key_data key 或 data
     * @returns {*} node 节点
     */
    getNode(key_data) {
      if (this.$refs.treeRef) {
        return this.$refs.treeRef.getNode(key_data)
      }
      return null
    },

    // 过滤节点
    filterNode(value) {
      if (this.$refs.treeRef) {
        this.$refs.treeRef.filter(value)
      }
    },
    // 节点点击事件
    nodeClick(data, node, treeNode) {
      this.$emit('node-click', data, node, treeNode)
    },

    // 节点拖拽成功事件
    dropSuccess(draggingNode, dropNode, dropType) {
      // draggingNode: 拖拽的节点
      // dropNode: 放置的节点
      // dropType: 放置的类型：before、after、inner
      this.$emit('drop-success', draggingNode, dropNode, dropType)
    }
  }
}
</script>

<style scoped lang="less">
.el-tree {
  width: 100%;
}
</style>