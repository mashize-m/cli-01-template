<template>
  <el-checkbox-group 
    v-model="selectedValues" 
    v-bind="groupProps"
    @change="handleChange"
  >
    <el-checkbox
      v-for="option in options"
      :key="_getOptionKey(option)"
      :label="_getOptionValue(option)"
      :disabled="option.disabled"
    >
      {{ _getOptionLabel(option) }}
    </el-checkbox>
  </el-checkbox-group>
</template>

<script>
export default {
  name: 'MszCheckboxGroup',
  props: {
    value: {
      type: Array,
      default: () => []
    },
    options: {
      type: Array,
      default: () => []
    },
    // 支持其他 ElementUI CheckboxGroup 的属性
    groupProps: {
      type: Object,
      default: () => ({})
    },
    // 字段映射配置
    fieldMapping: {
      type: Object,
      default: () => ({
        label: 'label',
        value: 'value',
        disabled: 'disabled'
      })
    }
  },
  
  data() {
    return {
      selectedValues: this.value || []
    }
  },
  
  watch: {
    value(newVal) {
      this.selectedValues = newVal || []
    },
    selectedValues(newVal) {
      this.$emit('input', newVal)
    }
  },
  
  methods: {
    // 获取选项的显示标签
    _getOptionLabel(option) {
      return option[this.fieldMapping.label] || option.label || option.value || ''
    },
    
    // 获取选项的值
    _getOptionValue(option) {
      return option[this.fieldMapping.value] || option.value || option.label || ''
    },
    
    // 获取选项的键
    _getOptionKey(option) {
      return option[this.fieldMapping.value] || option.value || option.label || ''
    },
    
    // 处理值变化
    handleChange(value) {
      this.$emit('input', value)
      this.$emit('change', value)
    }
  }
}
</script>