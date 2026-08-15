<template>
  <el-form :model="formData" v-bind="formOptions" ref="formRef">
    <el-row v-for="(row, rowIndex) in formConfig" :key="rowIndex" v-bind="getRowProps(row)">
      <el-col v-for="(col, colIndex) in row.data" :span="_computedSpan(col, row)" :key="colIndex">
        <el-form-item v-bind="col.formItemProps">
          <slot v-if="col.slot" :name="col.slot" :prop="col.formItemProps.prop" :formData="formData"></slot>
          <component
            v-else
            :is="col.type"
            v-model="formData[col.formItemProps.prop]"
            v-bind="col.fieldProps"
            :disabled="_isFieldDisabled(col)"
          />
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>

<script>
export default {
  name: 'Form',
  props: {
    formConfig: {
      type: Array,
      required: true,
      default: () => []
    },
    formOptions: {
      type: Object,
      default: () => ({})
    },
    rowOptions: {
      type: Object,
      default: () => ({})
    }
  },

  data() {
    return {
      formData: {},
      disabledFields: new Map()
    }
  },
  computed: {
    // 获取行的props，rows.props优先级高于rowOptions
    getRowProps() {
      return row => {
        return row.props || this.rowOptions
      }
    }
  },
  watch: {
    // 监听formConfig变化，重新初始化formData
    formConfig: {
      handler() {
        this.disabledFields.clear()
        this.initFormData()
      },
      deep: true
    }
  },
  methods: {
    // 内部
    // 计算列宽
    _computedSpan(col, row) {
      return col?.span || 24 / (row?.data?.length || 1)
    },
    // 判断字段是否禁用
    _isFieldDisabled(col) {
      let boo
      const isDisabled = this.disabledFields.get(col.formItemProps.prop)
      if (isDisabled !== undefined) {
        boo = isDisabled
      } else {
        boo = col?.fieldProps?.disabled || false
      }
      return boo
    },

    // 禁用
    // 设置字段禁用状态的方法
    /**
     * @param {string} prop 字段名
     * @param {boolean} disabled 是否禁用
     */
    setFieldDisabled(prop, disabled = true) {
      this.disabledFields.set(prop, disabled)
    },
    // 批量设置字段禁用状态
    setFieldsDisabled(props) {
      if (Array.isArray(props)) {
        props.forEach(prop => {
          this.disabledFields.set(prop, true)
        })
      } else {
        Object.entries(props).forEach(([prop, disabled]) => {
          this.disabledFields.set(prop, disabled)
        })
      }
    },
    // 清除字段禁用状态
    /**
     * @param {string} prop 字段名
     */
    clearFieldDisabled(prop) {
      if (prop) {
        this.disabledFields.delete(prop)
      } else {
        this.disabledFields.clear()
      }
    },
    // 获取字段禁用状态
    getFieldDisabled(prop) {
      return this.disabledFields.get(prop) || false
    },

    // FormData操作
    // 根据formConfig初始化formData
    initFormData(initialData = {}) {
      const data = {}

      // 首先设置传入的初始数据
      Object.assign(data, initialData)

      this.formConfig.forEach(row => {
        row.data.forEach(field => {
          const prop = field.formItemProps.prop
          if (prop) {
            // 如果已经存在值（来自initialData），则保留该值
            if (data[prop] !== undefined && data[prop] !== null) {
              return
            }

            // 如果fieldProps中有value，使用它作为初始值
            if (field.fieldProps?.value !== undefined) {
              data[prop] = field.fieldProps.value
            } else {
              // 根据不同的组件类型设置不同的默认值
              switch (field.type) {
                case 'el-cascader':
                  data[prop] = []
                  break
                case 'el-checkbox-group':
                  data[prop] = []
                  break
                case 'msz-checkbox-group':
                  data[prop] = []
                  break
                case 'el-switch':
                  data[prop] = false
                  break
                default:
                  data[prop] = null
              }
            }
          }
        })
      })

      this.formData = data
    },
    // 设置formData的方法
    setFormData(data) {
      Object.keys(data).forEach(key => {
        this.$set(this.formData, key, data[key])
      })
    },
    // 获取表单数据
    getFormData() {
      return this.formData
    },
    // 清空formData的方法
    resetForm(data = {}) {
      // 清空禁用状态
      this.disabledFields.clear()
      this.initFormData(data)
    },

    // 表单校验
    // 表单校验方法
    validate() {
      return new Promise(resolve => {
        if (!this.$refs.formRef) {
          resolve(false)
          return
        }

        this.$refs.formRef.validate(valid => {
          resolve(valid)
        })
      })
    },

    // 清空校验
    /**
     * @param {string | string[]} props 字段名
     */
    clearValidate(props) {
      if (this.$refs.formRef) {
        this.$refs.formRef.clearValidate(props)
      }
    },
    // 重置字段
    resetFields(props) {
      if (this.$refs.formRef) {
        this.$refs.formRef.resetFields(props)
      }
    }
  },
  mounted() {
    this.initFormData()
  }
}
</script>

<style scoped lang="less">
.el-form {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  .el-select {
    width: 100%;
  }
  .el-date-editor {
    width: 100%;
  }
  .el-cascader {
    width: 100%;
  }
}
</style>