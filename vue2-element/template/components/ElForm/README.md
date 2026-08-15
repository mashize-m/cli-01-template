# 公用组件只做展示用，业务逻辑外层处理

## 使用说明

### 基础用法

```js
//  main.js
import MszRadioGroup from './views/comp-test/MszRadioGroup/MszRadioGroup.vue'
import MszCheckboxGroup from "./views/comp-test/MszCheckboxGroup/MszCheckboxGroup.vue";
import MszSelect from "./views/comp-test/MszSelect/MszSelect.vue";

// 全局注册
Vue.component('MszRadioGroup', MszRadioGroup)
Vue.component('MszCheckboxGroup', MszCheckboxGroup)
Vue.component('MszSelect', MszSelect)
```

```vue
<template>
  <div class="page">
    <Form
      :formConfig="formConfig"
      :formOptions="formOptions"
      :rowOptions="{ gutter: 20 }"
      class="form"
      ref="formRef"
    >
      <template #szbm>
        <el-button >+添加</el-button>
      </template>
    </Form>
  </div>
</template>

<script>
import Form from './ElForm/Form.vue'
export default {
  name: 'comp',
  components: {
    Form
  },

  data() {
    return {
      formOptions: {
        'label-position': 'right',
        'label-width': '120px'
      },
      formConfig: [
        {
          data: [
            // col 数据
            {
              type: 'el-input',
              formItemProps: { prop: 'input', label: '项目' }, // el-form-item 属性
              fieldProps: {}, // 具体表单控件 属性
            },
            {
              type: 'msz-select',
              formItemProps: { prop: 'select', label: '下拉框' },
              fieldProps: { options: [{ label: '选项1', value: '1' }] }
            }
          ]
        },
        {
          data: [
            {
              type: 'el-date-picker',
              formItemProps: { prop: 'datepicker', label: '日期选择' },
              fieldProps: { type: 'date', format: 'yyyy 年 MM 月 dd 日', valueFormat: 'yyyy-MM-dd' }
            },
            {
              type: 'msz-radio-group',
              formItemProps: { prop: 'radio', label: '单选框' },
              fieldProps: {
                options: [
                  { label: '选项1', value: '1' },
                  { label: '选项2', value: '2' }
                ],
                groupProps:{
                    // 这里填 el-radio-group 的属性，主要是因为 ElementUI 不支持配置 options
                }
              }
            }
          ]
        },
        {
          data: [
            {
              type: 'msz-checkbox-group',
              formItemProps: { prop: 'checkbox', label: '复选框' },
              fieldProps: {
                options: [
                  { label: '选项1', value: '11' },
                  { label: '选项2', value: '22' }
                ],
                groupProps:{
                    // 这里填 el-radio-group 的属性，主要是因为 ElementUI 不支持配置 options
                }
              }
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
                          },
                          {
                            value: 'fankui',
                            label: '反馈'
                          }
                        ]
                      },
                      {
                        value: 'daohang',
                        label: '导航',
                        children: [
                          {
                            value: 'cexiangdaohang',
                            label: '侧向导航'
                          },
                          {
                            value: 'dingbudaohang',
                            label: '顶部导航'
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            }
          ]
        },
        {
          data: [
            {
              type: 'el-input',
              formItemProps: { prop: 'input', label: '文本框' },
              fieldProps: { type: 'textarea' } // 类型文本框
            },
            {
              type: 'el-switch',
              formItemProps: { prop: 'switch', label: '开关' }
            }
          ]
        },
        {
          data: [
            {
              slot: 'custom',
              formItemProps: { prop: 'custom', label: '自定义组件' } // 仍然可以用 formItemProps 配置
            },
            { slot: 'szbm', formItemProps: { prop: 'deptIds', label: '所在部门' } }
          ]
        }
      ]
    }
  },
  methods: {
  }
}
</script>

<style scoped lang="less"></style>
```


### formConfig 结构
```js
[
  {
    props: {}, // el-row 属性，可选
    data: [    // 表单项数组
      {
        type: 'el-input', // 组件类型，对应 ElementUI 组件名。el-select、、el-radio-group 、el-checkbox-group 三个组件要使用自定义的组件名
        formItemProps: {  // el-form-item 属性
          prop: 'fieldName', // 必填，对应表单数据键名
          label: '字段标签',
          rules: [] // 验证规则
        },
        fieldProps: {     // 组件属性，传递给具体表单控件
          placeholder: '请输入',
          clearable: true,
          options: [], // 对于选择器类组件
          groupProps:{}, // 这里填 el-select、、el-radio-group 、el-checkbox-group 三个自定义组件属性，主要是因为 ElementUI 不支持配置 options
        },
        span: 12, // 栅格宽度，可选，默认等分
        slot: 'customSlot' // 使用插槽时指定
      }
    ]
  }
]
```