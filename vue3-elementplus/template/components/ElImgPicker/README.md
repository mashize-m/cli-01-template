# 使用说明

```vue
<ElImgPicker
  v-model="formData[prop]"
  :customIcons="customIcons"
  iconAttr="src"
  @uploadIcon="uploadIcon"
  @removeIcon="removeIcon"
  @selectIcon="selectIcon"
  @getCustomIcons="getIcons"
></ElImgPicker>
<script>
// 图标选择
import ElImgPicker from "@/components/ElImgPicker/ElImgPicker.vue"
const customIcons = ref([])
const uploadIcon = () => {}
const removeIcon = () => {}
const selectIcon = () => {}
const getIcons = async () => {
  const res = await readAllIcon()
  customIcons.value = Object.entries(res.data).map(([key, value]) => ({
    key,
    src:
      typeof value === "string"
        ? value
            .replace(/^"(.*)"$/, "$1")
            .replace(/\\"/g, '"')
            .replace(/\\\\/g, "\\")
        : value
  }))
}
</script>
```
