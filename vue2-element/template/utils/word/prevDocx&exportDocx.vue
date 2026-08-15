<!--
 * @Description: 基于docxtemplater实现word模板文档下载功能
 * @Autor: mashize
 * @Date: 2023-01-30 17:30:52
 * @LastEditors: mashize
 * @LastEditTime: 2023-02-17 15:14:42
-->

<template>
  <div>
    <el-form ref="form" :model="form" label-width="80px">
      <el-form-item
        label="用户名称"
        prop="userName"
        :rules="{
          required: true,
          message: '请输入用户名称',
          trigger: 'blur',
        }"
      >
        <el-input v-model="form.userName"></el-input>
      </el-form-item>
      <el-form-item
        label="值"
        prop="value"
        :rules="{
          required: true,
          message: '当前项为必填项',
          trigger: 'blur',
        }"
      >
        <el-input v-model="form.value"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button
          style="background-color: #1094cb"
          type="primary"
          @click="onSubmit('form')"
          >导出</el-button
        >
        <el-button
          style="background-color: #1094cb"
          type="primary"
          @click="proviewWord('form')"
        >
          预览
        </el-button>
        <div id="bodyContainer"></div>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { previewDocx, exportDocx } from './tool'

export default {
  name: 'docxtemplate',
  data () {
    return {
      form: {
        userName: '',
        value: '',
        show: true,
        info: 'info信息',
        hid: true,
        hidinfo: 'hid info xinxi'
      },
      table: [
        {
          name: 'aaa',
          value: '111'
        },
        {
          name: 'bbb',
          value: '222'
        }
      ],
    }
  },
  methods: {
    onSubmit (formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          this.exportWord()
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    exportWord () {
      const table = this.table
      const obj = {
        ...this.form,
        table
      }
      exportDocx('/test.docx', obj, '测试.docx')
    },
    proviewWord () {
      const table = this.table
      const obj = {
        ...this.form,
        table
      }
      let bodyContainer = document.getElementById('bodyContainer')
      previewDocx('/test.docx', obj, bodyContainer)
    }
  }
}
</script>

<style scoped></style>
