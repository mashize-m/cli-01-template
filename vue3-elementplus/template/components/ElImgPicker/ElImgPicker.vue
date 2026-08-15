<template>
  <div class="imgPicker">
    <el-image :src="icon" v-if="icon" class="icon" />
    <el-popover
      v-model:visible="showPopover"
      trigger="click"
      placement="right"
      :width="300"
      ref="popoverRef"
      popper-class="pop"
    >
      <template #reference>
        <el-button @click="open">选择</el-button>
      </template>
      <div class="panel">
        <div class="base-title">基础图标</div>
        <el-scrollbar max-height="160px">
          <div class="base-icon-wrapper">
            <el-image v-for="url in defaultIcons" :key="url" :src="url" class="base-icon" @click="selectIcon(url)" />
          </div>
        </el-scrollbar>
        <div class="base-title custom-title">
          <span>自定义图标</span>
          <el-upload
            action=""
            multiple
            :show-file-list="false"
            :auto-upload="false"
            :on-change="upload"
            class="custom-upload"
          >
            <el-icon color="#409eff">
              <CirclePlusFilled />
            </el-icon>
          </el-upload>
          <el-icon :color="removeColor" @click="removeIcons" class="custom-remove-icon">
            <RemoveFilled />
          </el-icon>
        </div>
        <el-scrollbar max-height="160px">
          <div class="custom-icon-wrapper">
            <div v-for="(item, i) in customIcons" :key="i" class="custom-icon-item">
              <el-image :src="item[iconAttr]" class="custom-icon" @click="selectIcon(item[iconAttr])" />
              <div v-if="isRemoveMode" class="delete-overlay" @click.stop="removeCustomIcon(item)">
                <div class="delete-icon">
                  <el-icon color="#f56c6c" size="100%">
                    <DeleteFilled />
                  </el-icon>
                </div>
              </div>
            </div>
          </div>
        </el-scrollbar>
      </div>
    </el-popover>
  </div>
</template>

<script setup lang="ts" name="ElImgPicker">
const icon = defineModel() // 选择的图标
interface Props {
  customIcons?: any[] // 自定义的图标 列表
  iconAttr?: string // base64 图标属性
}
const { customIcons, iconAttr = "src" } = defineProps<Props>()

import { ref } from "vue"
import { img1, img2, img3, img4, img5, img6, img7 } from "./images"
const defaultIcons = ref([img1, img2, img3, img4, img5, img6, img7])
const showPopover = ref(false)
const removeColor = ref("#409EFF")
const isRemoveMode = ref(false) // 删除模式状态
const exitDeleteMode = () => {
  isRemoveMode.value = false
  removeColor.value = "#409EFF"
}

const emits = defineEmits(["uploadIcon", "removeIcon", "selectIcon", "getCustomIcons"])
const upload = (uploadFile, uploadFiles) => {
  exitDeleteMode()
  emits("uploadIcon", uploadFile, uploadFiles)
}

// 切换删除模式
const removeIcons = () => {
  isRemoveMode.value = !isRemoveMode.value
  removeColor.value = isRemoveMode.value ? "#F56C6C" : "#409EFF"
}

// 移除自定义图标
const removeCustomIcon = (item: any) => {
  emits("removeIcon", item)
}

// 获取所有数据
const open = () => {
  exitDeleteMode()
  emits("getCustomIcons")
}

const selectIcon = src => {
  showPopover.value = false
  icon.value = src
  exitDeleteMode()
  emits("selectIcon", src)
}
</script>

<style lang="less" scoped>
.imgPicker {
  width: 100%;
  height: 100%;
  display: flex;
  gap: 10px;

  .icon {
    width: 32px;
    height: 32px;
  }
}

.panel {
  width: 100%;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;

  .base-title {
    background-color: #f6f8ff;
    padding: 8px 0;
    margin-bottom: 10px;
  }

  .base-icon-wrapper,
  .custom-icon-wrapper {
    /* 定义列数 */
    --gap: 10px;
    /* 定义间距 */
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-content: flex-start;
    gap: var(--gap);
  }

  .base-icon,
  .custom-icon {
    width: 36px;
    height: 36px;
    box-sizing: border-box;
    cursor: pointer;
  }

  .custom-title {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 6px;
    margin-top: 10px;
  }

  .custom-upload {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .custom-remove-icon {
    cursor: pointer;
  }

  .custom-icon-item {
    position: relative;
    display: inline-block;

    .delete-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border-radius: 4px;

      .delete-icon {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
  }
}
</style>
