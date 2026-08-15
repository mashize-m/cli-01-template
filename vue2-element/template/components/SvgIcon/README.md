# 公用组件只做展示用，业务逻辑外层处理

## 使用说明

### 全局注册

```js
// 导入svg-icon组件
import SvgIcon from "@/components/SvgIcon/SvgIcon.vue"
// iconfont.js是在 iconfont 网站下载的项目图标文件
// 模式：Symbol（svg模式） ，生成本地链接，浏览器打开后，复制内容到 iconfont.js 文件中
import "@/components/SvgIcon//iconfont.js" 

Vue.component('SvgIcon', SvgIcon)
```

### 基本使用

```html
<template>
  <div class="page">
     <!-- 使用默认设置 -->
    <SvgIcon icon="icon-gengduo" />
    
    <!-- 所有参数 -->
    <SvgIcon icon="icon-gengduo" size="24" color="#303133" activeColor="#409eff" :active="active" />

    <el-button @click="active = !active">切换激活状态</el-button>
  </div>
</template>

<script>
export default {
  name: 'comp',
  components: {},
  data() {
    return {
      active:false
    }
  },
  methods: {}
}
</script>

<style scoped lang="less"></style>
```