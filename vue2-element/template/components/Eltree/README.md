# 公用组件只做展示用，业务逻辑外层处理

## 使用说明

```vue
<template>
  <div class="page">
    <!-- 基础树 -->
    <Tree :data="treeData" plan="base" />
    <!-- 复选树 -->
    <Tree :data="treeData" plan="select" ref="treeRef" />
    <!-- 过滤树 -->
    <el-input v-model="filterText" placeholder="输入关键字过滤" clearable />
    <Tree :data="treeData" plan="filter" ref="treeRef2"  />
    <!-- 拖拽树 -->
    <Tree :data="treeData" plan="drag" ref="treeRef" @drop-success="dropSuccess" />
    <!-- 自定义节点树 -->
    <Tree :data="treeData" :tree-options="treeOptions" @node-click="nodeClick">
      <template #tree-node="{ nodeData }">
        <div>
          <span style="margin-right: 8px">{{ nodeData.label }}</span>
          <el-tag  size="small">{{ nodeData.id }}</el-tag>
        </div>
      </template>
    </Tree>
  </div>
</template>

<script>
import Tree from './Eltree/Tree.vue'
export default {
  name: 'comp',
  components: {
    Tree
  },
  data() {
    return {
      treeData: [
        {
          id: 1,
          label: '一级 1',
          dataType:'root',
          children: [
            {
              id: 4,
              label: '二级 1-1',
              dataType: "folder",
              children: [
                {
                  id: 9,
                  label: '三级 1-1-1',
                  dataType: "last",
                },
                {
                  id: 10,
                  label: '三级 1-1-2',
                  dataType: "last",
                }
              ]
            }
          ]
        },
      ],
      treeOptions: {},
      filterText: ''
    }
  },
  watch: {
    filterText: function (val) {
      this.$refs.treeRef2.filterNode(val)
    }
  },
  methods: {
    nodeClick(data, node, treeNode) {
      console.log('节点点击:', data)
      this.$message.success(`点击了 ${data.label}`)
    },
    dropSuccess(draggingNode, dropNode, dropType) {
      console.log('拖拽点击:', draggingNode)
      this.$message.success(`拖拽了 ${draggingNode.label}`)
    }
  }
}
</script>

<style scoped lang="less"></style>
```