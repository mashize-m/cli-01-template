# 公用组件只做展示用，业务逻辑外层处理

## 使用说明

```vue
<Form :formConfig="formConfig" :formOptions="formOptions" :rowOptions="{ gutter: 20 }" class="form" ref="formRef">
  <template #szbm>
    <el-tag v-for="tag in tags" :key="tag.name" closable @close="handleClose(tag)">{{ tag.name }}</el-tag>
    <el-button @click="addDept">+添加</el-button>
  </template>
</Form>

<script>
import Form from "@/components/ElForm/Form.vue"
import { ref } from "vue"
const formRef = ref<InstanceType<typeof Form>>() // Form组件实例
const formOptions = ref({
  "label-position": "right",
  "label-width": "120px"
})
const formConfig: any = [
  {
    props: {}, // row 属性
    data: [ // col 数据
      {
        type: 'el-input',
        formItemProps: { prop: 'input', label: '项目' }, // el-form-item 属性
        fieldProps: {}, // 具体表单控件 属性
        span:12 // 默认根据数量计算
      },
      {
        type: 'el-select',
        formItemProps: { prop: 'select', label: '下拉框' },
        fieldProps: { options: [{ label: '选项1', value: '1' }] },
      }
    ],
  },
  {
    data: [
      {
        type: 'el-date-picker',
        formItemProps: { prop: 'datepicker', label: '日期选择' },
        fieldProps: { type: 'date', format: 'yyyy 年 MM 月 dd 日', valueFormat: 'yyyy-MM-dd' },
      },
      {
        type: 'el-radio-group',
        formItemProps: { prop: 'radio', label: '单选框' },
        fieldProps: { options: [{ label: '选项1', value: '1' }, { label: '选项2', value: '2' }] },
      }
    ],
  },
  {
    data: [
      {
        type: 'el-checkbox-group',
        formItemProps: { prop: 'checkbox', label: '复选框' },
        fieldProps: { options: [{ label: '选项1', value: '11' }, { label: '选项2', value: '22' }] },
      },
      {
        type: 'el-cascader',
        formItemProps: { prop: 'cascader', label: '级联' },
        fieldProps: {
          showAllLevels: false,
          props: { expandTrigger: 'hover' },
          options: [
            {
              value: 'zhinan',
              label: '指南',
              children: [
                {
                  value: 'shejiyuanze',
                  label: '设计原则',
                  children: [
                    {
                      value: 'yizhi',
                      label: '一致'
                    }, {
                      value: 'fankui',
                      label: '反馈'
                    }
                  ]
                },
                {
                  value: 'daohang',
                  label: '导航',
                  children: [{
                    value: 'cexiangdaohang',
                    label: '侧向导航'
                  }, {
                    value: 'dingbudaohang',
                    label: '顶部导航'
                  }]
                }
              ]
            }
          ]
        },
      }
    ],
  },
  {
    data: [
      {
        type: 'el-input',
        formItemProps: { prop: 'input', label: '文本框' },
        fieldProps: { type: "textarea" } // 类型文本框
      },
      {
        type: 'el-switch',
        formItemProps: { prop: 'switch', label: '开关' },
      },
    ]
  },
  {
    data: [
      {
        slot: 'custom',
        formItemProps: { prop: 'custom', label: '自定义组件' },  // 仍然可以用 formItemProps 配置
      },
      { slot: 'szbm', formItemProps: { prop: "deptIds", label: "所在部门" } },
    ],
  },
]
</script>
```

# 优化原先的代码。使用动态组件。后续重点是formConfig的配置。

```html
<template v-if="col.type === 'input'">
  <el-form-item v-bind="col.formItemProps">
    <el-input v-model="formData[col.formItemProps.prop]" v-bind="col.fieldProps"></el-input>
  </el-form-item>
</template>
<template v-else-if="col.type === 'select'">
  <el-form-item v-bind="col.formItemProps">
    <el-select v-model="formData[col.formItemProps.prop]" v-bind="col.fieldProps"></el-select>
  </el-form-item>
</template>
<template v-else-if="col.type === 'datepicker'">
  <el-form-item v-bind="col.formItemProps">
    <el-date-picker v-model="formData[col.formItemProps.prop]" v-bind="col.fieldProps"></el-date-picker>
  </el-form-item>
</template>
<template v-else-if="col.type === 'radio'">
  <el-form-item v-bind="col.formItemProps">
    <el-radio-group v-model="formData[col.formItemProps.prop]" v-bind="col.fieldProps"></el-radio-group>
  </el-form-item>
</template>
<template v-else-if="col.type === 'checkbox'">
  <el-form-item v-bind="col.formItemProps">
    <el-checkbox-group v-model="formData[col.formItemProps.prop]" v-bind="col.fieldProps"></el-checkbox-group>
  </el-form-item>
</template>
<template v-else-if="col.type === 'textarea'">
  <el-form-item v-bind="col.formItemProps">
    <el-input type="textarea" v-model="formData[col.formItemProps.prop]" v-bind="col.fieldProps" />
  </el-form-item>
</template>
<template v-else-if="col.type === 'cascader'">
  <el-form-item v-bind="col.formItemProps">
    <el-cascader v-model="formData[col.formItemProps.prop]" v-bind="col.fieldProps" />
  </el-form-item>
</template>
<template v-else-if="col.type === 'switch'">
  <el-form-item v-bind="col.formItemProps">
    <el-switch v-model="formData[col.formItemProps.prop]" v-bind="col.fieldProps"></el-switch>
  </el-form-item>
</template>
```
