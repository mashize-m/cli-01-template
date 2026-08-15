import XLSX from 'xlsx'
import XLSXStyle from 'xlsx-style'

/**
 * @description 根据选择的行数据导出excel
 * @param {Array} row table选择的行数据，需二次处理，key值为标题
 * @param {String} fileName 导出的文件名称
 */
function exportExcelByRow(row, fileName) {
  const name = fileName || `user${new Date().getTime()}.xlsx`
  // // 对选择的表格数据处理：添加标题
  // let arr = this.selectionList.map((item) => {
  //   return {
  //     日期: item.date,
  //     姓名: item.name,
  //     地址: item.address,
  //   }
  // })
  // 将json数据变为sheet数据
  // json_to_sheet: 将一个由对象组成的数组转成sheet；
  let sheet = XLSX.utils.json_to_sheet(arr)
  // 新建表格
  let book = XLSX.utils.book_new()
  // 在表格中插入一个sheet
  XLSX.utils.book_append_sheet(book, sheet, 'sheet1')
  // 通过xlsx的writeFile方法将文件写入
  XLSX.writeFile(book, name)
}
/**
 * @description 根据table导出excel
 * @param {Dom} ele table的DOM元素
 * @param {String} fileName 导出的文件名称
 */
function exportExcelByTable(ele, fileName) {
  const name = fileName || `user${new Date().getTime()}.xlsx`
  // 获取dom元素（2种方式）
  // let table1 = document.querySelector("#table1");  // 原生dom
  // let table = this.$refs.tableDataRef.$el
  // table_to_sheet: 将一个table dom直接转成sheet，会自动识别colspan和rowspan并将其转成对应的单元格合并；
  let sheet = XLSX.utils.table_to_sheet(ele)
  let book = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(book, sheet, 'sheet1')
  XLSX.writeFile(book, name)
}

/**
 * @description 根据二维数组导出excel
 * @param {Array} aoa 二维数组
 * @param {Array} merge 合并单元格的数组对象
 * @param {Array} cols 列宽的数组独享
 * @param {Function} styleFun xlsx单元格样式设置函数
 * @param {String} fileName 文件名
 */
function exportExcelByAOA(aoa, merge, cols, styleFun, fileName ) {
  let sheet = XLSX.utils.aoa_to_sheet(aoa)
  console.log(sheet, '---sheet')
  // 设置合并的单元格
  if (merge) {
    sheet['!merges'] = merge
  }
  // 设置列宽：每列的列宽
  if (cols) {
    sheet['!cols'] = cols
  }
  // 设置样式
  if (styleFun) {
    styleFun(sheet)
  }
  // 九、导出excel
  openDownloadDialog(
    sheet2blob(sheet),
    fileName || new Date().getTime() + '.xlsx' || '表名.xlsx'
  )
}
// sheet 生成blob文件
function sheet2blob(sheet, sheetName) {
  sheetName = sheetName || 'sheet1'
  let workbook = XLSX.utils.book_new()
  workbook.SheetNames.push(sheetName)
  workbook.Sheets[sheetName] = sheet
  // 生成excel的配置项
  var wopts = {
    bookType: 'xlsx', // 要生成的文件类型
    bookSST: false, // 是否生成Shared String Table，官方解释是，如果开启生成速度会下降，但在低版本IOS设备上有更好的兼容性
    type: 'binary',
  }
  var wbout = XLSXStyle.write(workbook, wopts)
  var blob = new Blob([s2ab(wbout)], { type: 'application/octet-stream' })

  return blob
}
// 下载方法
function openDownloadDialog(url, saveName) {
  if (typeof url === 'object' && url instanceof Blob) {
    url = URL.createObjectURL(url) // 创建blob地址
  }
  let aLink = document.createElement('a')
  aLink.href = url
  aLink.download = saveName || '' // HTML5新增的属性，指定保存文件名，可以不要后缀，注意，file:///模式下不会生效
  let event
  if (window.MouseEvent) event = new MouseEvent('click')
  else {
    event = document.createEvent('MouseEvents')
    event.initMouseEvent(
      'click',
      true,
      false,
      window,
      0,
      0,
      0,
      0,
      0,
      false,
      false,
      false,
      false,
      0,
      null
    )
  }
  aLink.dispatchEvent(event)
}
// 字符串转ArrayBuffer
function s2ab(s) {
  var buf = new ArrayBuffer(s.length)
  var view = new Uint8Array(buf)
  for (var i = 0; i !== s.length; ++i) view[i] = s.charCodeAt(i) & 0xff
  return buf
}

export { exportExcelByAOA, exportExcelByRow, exportExcelByTable }
