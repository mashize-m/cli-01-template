# 使用说明

```vue
<template>
  <div class="page">
    <ElImgPicker
      v-model="selectedIcon"
      :customIcons="customIcons"
      icon-attr="src"
      @uploadIcon="uploadIcon"
      @removeIcon="removeIcon"
      @selectIcon="selectIcon"
      @getCustomIcons="getCustomIcons"
    />
  </div>
</template>

<script>
import ElImgPicker from './ElImgPicker/ElImgPicker.vue'
export default {
  name: 'comp',
  components: {
    ElImgPicker
  },
  data() {
    return {
      selectedIcon: '',
      customIcons: []
    }
  },
  methods: {
    _fileToBase64() {
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => {
          // reader.result 是包含 data:image/png;base64, 前缀的完整base64字符串
          resolve(reader.result)

          // 如果你只需要纯base64数据，可以使用 split(',')[1]
          // 去掉 data:image/png;base64, 前缀，只保留纯base64数据
          // const base64 = (reader.result as string).split(",")[1]
          // resolve(base64)
        }

        reader.onerror = error => {
          reject(new Error('文件读取失败: ' + error))
        }

        reader.readAsDataURL(file)
      })
    },
    async uploadIcon(file, fileList) {
      try {
        // 上传的图片，转为base64
        const file = uploadFile.raw || uploadFile.file
        if (!file) {
          console.error('未找到文件')
          return
        }
        // 检查文件类型是否为图片
        if (!file.type.startsWith('image/')) {
          console.error('请上传图片文件')
          return
        }
        // 将图片转为base64
        const base64str = await this._fileToBase64(file)
        // 上传
        // await createIcon(uuidv4(), base64str)
        // 重新获取自定义图标列表
        // await getCustomIcons()
      } catch (error) {
        this.$message.error('图标上传失败')
      }
    },
    removeIcon(item) {},
    selectIcon(src) {},
    async getCustomIcons() {
      // 请求获取自定义图标
      // const res = await readAllIcon()
      const res = {data:[]}
      this.customIcons = Object.entries(res.data).map(([key, value]) => ({
        key,
        src:
          typeof value === 'string'
            ? value
                .replace(/^"(.*)"$/, '$1')
                .replace(/\\"/g, '"')
                .replace(/\\\\/g, '\\')
            : value
      }))
    }
  }
}
</script>

<style scoped lang="less"></style>
```
