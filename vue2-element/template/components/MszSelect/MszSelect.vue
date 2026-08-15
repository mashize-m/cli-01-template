<template>
  <el-select 
    v-model="selectedValue" 
    v-bind="groupProps"
    @change="handleChange"
  >
    <el-option
      v-for="option in options"
      :key="_getOptionKey(option)"
      :label="_getOptionLabel(option)"
      :value="_getOptionValue(option)"
      :disabled="option.disabled"
    >
    </el-option>
  </el-select>
</template>

<script>
export default {
  name: 'MszSelect',
  props: {
    value: {
      type: [String, Number, Boolean],
      default: ''
    },
    options: {
      type: Array,
      default: () => []
    },
    // 支持其他 ElementUI RadioGroup 的属性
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
      selectedValue: this.value
    }
  },
  
  watch: {
    value(newVal) {
      this.selectedValue = newVal
    },
    selectedValue(newVal) {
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