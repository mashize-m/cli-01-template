<template>
  <div>
    <el-button @click="exportExcelByTable">导出table表格</el-button>
    <el-button @click="exportExcel">导出自定义表格</el-button>
  </div>
</template>

<script>
// index.js的部分方法，还是需要重写一下的
import { exportExcelByAOA } from './index'

export default {
  name: 'exportExcel',
  data () {
    return {
      aoa: [ // 二维数组
        ['附件1'],
        ['一码管地”系统数据情况汇总表'],
        ['业务类型', '指标', '5月', '1-5月', '数据完整率'], // 特别注意合并的地方后面预留2个null
        ['用地预审选址', '项目个数', '10', '20', '100%'],
        ['用地预审选址', '用地面积（㎡）', '100', '200', '100%'],
        ['规划调整', '项目个数', '30', '40', '100%'],
        ['成片开发方案', '项目个数', '50', '60', '100%'],
        ['成片开发方案', '土地总面积（㎡）', '70', '80', '100%'],
        ['成片开发方案', '拟征收土地面积（㎡）', '90', '100', '100%']
      ],
      merge: [ // 合并规则。0，4是指第0列和第4列，如果上下值一样，那么就合并单元格
        { col: 0 },
        { col: 4 }
      ]
    }
  },
  methods: {
    // 获取每列的列宽
    getCols (cols) {
      let list = []
      // 每列的列宽
      cols.forEach((item, index) => {
        if (index === 0 || index === 1) {
          list.push({
            wpx: 150, // 单元格列宽
          })
        } else {
          list.push({
            wpx: 100,
          })
        }
      })
      // list = [
      //   {
      //     wpx: 120, // 单元格列宽
      //   },
      //   {
      //     wpx: 150,
      //   },
      //   {
      //     wpx: 100,
      //   },
      //   {
      //     wpx: 100,
      //   },
      //   {
      //     wpx: 100,
      //   },
      // ]
      return list
    },
    // 处理数据重复值
    unipFunc (list, objKey) {
      let key = {} // 存储的 key 是type的值，value是在indeces中对应数组的下标
      let indices = [] // 数组中每一个值是一个数组，数组中的每一个元素是原数组中相同type的下标
      list.map((item, index) => {
        // 根据对应字段 分类（type）
        let itemKey = item[objKey]
        let _index = key[itemKey]
        if (_index !== undefined) {
          indices[_index].push(index)
        } else {
          key[itemKey] = indices.length
          indices.push([index])
        }
      })
      // 归类结果
      let result = []
      let resultIndex = []
      indices.map((item) => {
        item.map((index) => {
          if (item.length > 1) {
            result.push(list[index])
            resultIndex.push(index)
          }
        })
      })
      return { result, resultIndex, indices }
    },
    // 获取合并单元格规则：如果上下值一样，那么就合并单元格
    getMergeArr (aoa, merge) {
      let mergeArr = []
      let { indices } = this.unipFunc(aoa, 0)
      console.log(indices, '---indices')
      merge.forEach((item) => {
        indices.forEach((indexArr) => {
          if (indexArr.length > 1) {
            mergeArr.push({
              s: { r: indexArr[0], c: item.col },
              e: { r: indexArr[indexArr.length - 1], c: item.col },
            })
          }
        })
      })
      mergeArr.unshift({
        s: { r: 1, c: 0 },
        e: { r: 1, c: 4 },
      })
      // const mergeArr = [
      //   { s: { r: 1, c: 0 }, e: { r: 1, c: 4 } } // 合并第一行, 第一列到第四列的单元格
      // ]
      return mergeArr
    },
    // 设置样式
    setStyle (sheet) {
      Object.keys(sheet).forEach((item, index) => {
        if (sheet[item].t) {
          sheet[item].s = {
            // 对齐方式相关样式
            alignment: {
              vertical: 'center', // 垂直对齐方式
              horizontal: 'center', // 水平对齐方式
              wrapText: true, // 自动换行
            },
          }
        }
      })
    },
    exportExcelByTable () {
      // 获取合并单元格
      const mergeArr = this.getMergeArr(this.aoa, this.merge)
      // 获取每列的列宽
      const colsWidth = this.getCols(this.aoa[2])
      exportExcelByAOA(this.aoa, mergeArr, colsWidth, this.setStyle)
    },
    exportExcel () {

    }
  }
}
</script>

<style lang="less" scoped>
</style>
