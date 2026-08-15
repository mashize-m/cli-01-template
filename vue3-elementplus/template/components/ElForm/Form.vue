<template>
  <el-form :model="formData" v-bind="formOptions" ref="formRef">
    <el-row v-for="(row, rowIndex) in formConfig" :key="rowIndex" v-bind="getRowProps(row)">
      <el-col v-for="(col, colIndex) in row.data" :span="computedSpan(col, row)" :key="colIndex">
        <el-form-item v-bind="col.formItemProps">
          <slot :name="col.slot" v-if="col.slot" :prop="col.formItemProps.prop" :formData="formData"></slot>
          <component
            v-else
            :is="col.type"
            v-model="formData[col.formItemProps.prop]"
            v-bind="col.fieldProps"
            :disabled="isFieldDisabled(col)"
          />
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>

<script setup lang="ts" name="Form">
import { ref, computed, watch } from "vue"
// 定义单个表单项的接口
interface FormField {
  type: string
  formItemProps: {
    prop: string
    label?: string
    rules?: any[]
    [key: string]: any
  }
  fieldProps?: {
    [key: string]: any
    value?: any
  }
  span?: number
  slot?: string
}
// 定义行的接口
interface FormRow {
  props?: Record<string, any>
  data: FormField[]
}
// 定义props
interface Props {
  formConfig: FormRow[]
  formOptions?: Record<string, any>
  rowOptions?: Record<string, any>
}

const props = defineProps<Props>()

// 获取行的props，rows.props优先级高于rowOptions
const getRowProps = computed(() => (row: FormRow) => {
  return row.props || props.rowOptions
})
// 计算列宽
const computedSpan = (col: FormField, row: FormRow) => {
  return col?.span || 24 / (row?.data?.length || 1)
}

// 初始化formData
import type { FormInstance as ElFormInstance } from "element-plus"
const formData = ref<Record<string, any>>({})
const formRef = ref<ElFormInstance>()
// 存储禁用状态的Map
const disabledFields = ref<Map<string, boolean>>(new Map())
// 判断字段是否禁用
const isFieldDisabled = (col: FormField): boolean => {
  let boo
  const isDisabled = disabledFields.value.get(col.formItemProps.prop)
  if (isDisabled !== undefined) {
    boo = isDisabled
  } else {
    boo = col?.fieldProps?.disabled || false
  }
  return boo
}
// 设置字段禁用状态的方法
const setFieldDisabled = (prop: string, disabled: boolean = true) => {
  disabledFields.value.set(prop, disabled)
}
// 批量设置字段禁用状态
const setFieldsDisabled = (props: string[] | Record<string, boolean>) => {
  if (Array.isArray(props)) {
    props.forEach(prop => {
      disabledFields.value.set(prop, true)
    })
  } else {
    Object.entries(props).forEach(([prop, disabled]) => {
      disabledFields.value.set(prop, disabled)
    })
  }
}
// 清除字段禁用状态
const clearFieldDisabled = (prop?: string) => {
  if (prop) {
    disabledFields.value.delete(prop)
  } else {
    disabledFields.value.clear()
  }
}
// 获取字段禁用状态
const getFieldDisabled = (prop: string): boolean => {
  return disabledFields.value.get(prop) || false
}

// 根据formConfig初始化formData
const initFormData = (initialData: Record<string, any> = {}) => {
  const data: Record<string, any> = {}

  // 首先设置传入的初始数据
  Object.assign(data, initialData)

  props.formConfig.forEach(row => {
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
            case "el-checkbox-group":
              data[prop] = []
              break
            case "el-switch":
              data[prop] = false
              break
            default:
              data[prop] = null
          }
        }
      }
    })
  })
  formData.value = data
}
// 更新formData的方法
// const updateFormData = (prop: string, value: any) => {
//   console.log('updateFormData:')
//   if (formData.value && typeof formData.value === 'object') {
//     formData.value[prop] = value
//   }
// }
// 设置formData的方法
const setFormData = (data: Record<string, any>) => {
  Object.keys(data).forEach(key => {
    formData.value[key] = data[key]
  })
}
// 清空formData的方法
const resetForm = (data: Record<string, any>) => {
  // 清空禁用状态
  disabledFields.value.clear()
  initFormData(data)
}
// 表单校验方法
const validate = (): Promise<boolean> => {
  return new Promise(resolve => {
    if (!formRef.value) {
      resolve(false)
      return
    }

    formRef.value.validate(valid => {
      resolve(valid)
    })
  })
}

// 清空校验
const clearValidate = (props?: string | string[]) => {
  if (formRef.value) {
    formRef.value.clearValidate(props)
  }
}
// 重置字段
const resetFields = (props?: string | string[]) => {
  if (formRef.value) {
    formRef.value.resetFields(props)
  }
}

// 监听formConfig变化，重新初始化formData
watch(
  () => props.formConfig,
  () => {
    // 清空之前的禁用状态
    disabledFields.value.clear()
    initFormData()
  },
  { deep: true }
)

initFormData()

// 暴露给父组件的方法
defineExpose({
  formData,
  getFormData: () => formData.value,
  setFormData,
  resetForm,
  validate,
  clearValidate,
  resetFields,
  // 新增的禁用字段相关方法
  setFieldDisabled,
  setFieldsDisabled,
  clearFieldDisabled,
  getFieldDisabled
})
</script>

<style scoped lang="less">
.el-form {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
}
</style>
