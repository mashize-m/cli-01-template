
// import { Loading } from 'element-ui'

import { post } from "../Api/request"

const typeList = [
  'avi',
  'doc',
  'docx',
  'dwg',
  'eps',
  'exe',
  'flv',
  'gif',
  'jpeg',
  'jpg',
  'mp3',
  'mp4',
  'pdf',
  'png',
  'ppt',
  'psd',
  'rar',
  'raw',
  'shp',
  'tif',
  'txt',
  'wav',
  'xls',
  'xlsx',
  'zip',
]


/**
 * @description 根据 URL 下载文件。【调用浏览器的下载器】
 * @param {String} url 【必填】下载的url，也可以是data:URL（Base64字符串）/blob:域名/...
 * @param {String} downloadName 下载文件名称
 */
function downloadByURL(url, downloadName) {
  if (!url) {
    throw new Error('url必填')
  }
  let link = document.createElement('a') // 新建A标签
  link.href = url // 下载的路径
  if (downloadName) {
    if (downloadName.indexOf('.') !== -1) {
      const arr = downloadName.split('.')
      const ele = arr[arr.length - 1]
      if (typeList.indexOf(ele) !== -1) {
        link.download = downloadName // 下载的文件名，可以为空. 跨域不生效
      } else {
        throw new Error(
          '文件格式不支持，请在 utils/DownloadFile/index.js 的 typeList 数组中添加'
        )
      }
    } else {
      throw new Error('downloadName必须带有文件格式后缀')
    }
  }
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click() // 触发点击事件
  document.body.removeChild(link)
}

// 注意：
// get请求需要添加config：{responseType: 'blob'}
// post请求需要添加 config：{headers:{'Content-Type': 'multipart/form-data;'}, responseType: 'blob'}

/**
 * @description 根据 文件流 下载文件 【调用浏览器的下载器】
 * @param {Object} response 文件流默认返回格式，包含 stream 和 headers
 */
function downloadByStream(response) {
  const url = window.URL.createObjectURL(new Blob([response.data]))
  // 解析文件名
  let downloadName = response.headers['content-disposition'].split('=')[1];
  // 去除文件名前后的引号
  downloadName = downloadName.replace(/^"|"$/g, '');
  downloadByURL(url, decodeURIComponent(downloadName))
  window.URL.revokeObjectURL(url)
}

/**
 *  @description 根据 文件流 预览文件 【调用浏览器的预览器】 tpye必传，否则预览失效
 * @param {response} response 文件流
 * @returns URL 预览的URL
 */
function previewByStream(response) {
  const url = window.URL.createObjectURL(new Blob([response.data],  {type: response.data.type}))
  window.open(url)
}
// 用处好像不大
// /**
//  * @description 带提示的下载功能。【不调用浏览器下载器，而是通过请求下载Blob，下载完成直接显示】
//  * @param {String} url 下载的url
//  * @param {String} downloadName 下载文件名称
//  * @param {Function} callback 下载后的回调函数
//  */
// function downloadFileByURLHaveLoading(url, downloadName, callback) {
//   const loading = Loading.service({
//     lock: true,
//     text: '正在下载中',
//     spinner: 'el-icon-loading',
//   })
//   // load && load()
//   let x = new XMLHttpRequest()
//   x.open('GET', url, true)
//   x.responseType = 'blob'
//   // 下载文件
//   x.onload = function () {
//     const url = window.URL.createObjectURL(x.response)
//     downloadFileByURL(url, downloadName)
//     window.URL.revokeObjectURL(url)
//     loading.close()
//     callback && callback()
//   }
//   x.send()
// }

export { downloadByURL, downloadByStream, previewByStream }
