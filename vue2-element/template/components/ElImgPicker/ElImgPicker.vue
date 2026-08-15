<template>
  <div class="imgPicker">
    <el-image :src="currentIcon" v-if="currentIcon" class="icon" />
    <el-popover
      :visible.sync="showPopover"
      trigger="click"
      placement="right"
      :width="300"
      ref="popoverRef"
      popper-class="pop"
    >
      <template slot="reference">
        <el-button @click="open">选择</el-button>
      </template>
      <div class="panel">
        <div class="base-title">基础图标</div>
        <el-scrollbar :max-height="160">
          <div class="base-icon-wrapper">
            <el-image
              v-for="url in defaultIcons"
              :key="url"
              :src="url"
              class="base-icon"
              @click="selectIcon(url)"
            />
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
            <i class="el-icon-circle-plus custom-plus-icon" color="#409eff"></i>
          </el-upload>
          <i class="el-icon-remove custom-remove-icon" color="removeColor" @click="removeIcons"></i>
        </div>
        <el-scrollbar :max-height="160">
          <div class="custom-icon-wrapper">
            <div v-for="(item, i) in customIcons" :key="i" class="custom-icon-item">
              <el-image :src="item[iconAttr]" class="custom-icon" @click="selectIcon(item[iconAttr])" />
              <div v-if="isRemoveMode" class="delete-overlay" @click.stop="removeCustomIcon(item)">
                <div class="delete-icon">
                  <el-icon color="#f56c6c" style="width: 100%; height: 100%">
                    <i class="el-icon-delete"></i>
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

<script>
import { img1, img2, img3, img4, img5, img6, img7 } from './images'
export default {
  name: 'ElImgPicker',

  props: {
    // v-model 绑定的图标
    value: {
      type: String,
      default: ''
    },
    // 自定义的图标列表
    customIcons: {
      type: Array,
      default: () => []
    },
    // base64 图标属性
    iconAttr: {
      type: String,
      default: 'src'
    }
  },

  data() {
    return {
      // 默认图标
      defaultIcons: [img1, img2, img3, img4, img5, img6, img7],
      // 当前选中的图标（内部使用）
      currentIcon: this.value,
      // 弹窗显示状态
      showPopover: false,
      // 删除按钮颜色
      removeColor: '#409EFF',
      // 删除模式状态
      isRemoveMode: false
    }
  },

  watch: {
    // 监听 value 变化，更新当前图标
    value(newVal) {
      this.currentIcon = newVal
    },

    // 监听当前图标变化，触发 input 事件
    currentIcon(newVal) {
      this.$emit('input', newVal)
    }
  },

  methods: {
    // 退出删除模式
    exitDeleteMode() {
      this.isRemoveMode = false
      this.removeColor = '#409EFF'
    },
    // 上传文件
    upload(file, fileList) {
      this.exitDeleteMode()
      this.$emit('uploadIcon', file, fileList)
    },
    // 切换删除模式
    removeIcons() {
      this.isRemoveMode = !this.isRemoveMode
      this.removeColor = this.isRemoveMode ? '#F56C6C' : '#409EFF'
    },
    // 移除自定义图标
    removeCustomIcon(item) {
      this.$emit('removeIcon', item)
    },
    // 打开弹窗
    open() {
      this.exitDeleteMode()
      this.$emit('getCustomIcons')
    },
    // 选择图标
    selectIcon(src) {
      this.showPopover = false
      this.currentIcon = src
      this.exitDeleteMode()
      this.$emit('selectIcon', src)
    }
  }
}
</script>

<style scoped>
.imgPicker {
  width: 100%;
  height: 100%;
  display: flex;
  gap: 10px;
  align-items: center;
}

.imgPicker .icon {
  width: 32px;
  height: 32px;
}

.panel {
  width: 100%;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.panel .base-title {
  background-color: #f6f8ff;
  padding: 8px 10px;
  margin-bottom: 10px;
  font-weight: bold;
  /* text-align: center; */
}

.base-icon-wrapper,
.custom-icon-wrapper {
  /* 定义间距 */
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-content: flex-start;
  gap: 10px;
}

.base-icon,
.custom-icon {
  width: 36px;
  height: 36px;
  box-sizing: border-box;
  cursor: pointer;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
}

.base-icon:hover,
.custom-icon:hover {
  border-color: #409eff;
}

.custom-title {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  margin-top: 10px;
  /* padding: 8px 10px !important; */
}

.custom-upload {
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.custom-remove-icon {
  cursor: pointer;
  font-size: 16px;
  margin-left: 5px;
}
.custom-plus-icon {
  font-size: 16px;
  margin-left: 5px;
}

.custom-icon-item {
  position: relative;
  display: inline-block;
}

.custom-icon-item .delete-overlay {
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
}

.custom-icon-item .delete-overlay .delete-icon {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>