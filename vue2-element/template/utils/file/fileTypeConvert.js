
/**
 * @description 将 img的url转为 file
 * @param {String} url img的url地址
 * @param {String} fileName 转换的file文件名
 * @returns Promise
 */
function imgToFile(url, fileName) {
  return new Promise((resolve, reject) =>{
    let image = new Image()
    // image.setAttribute("crossOrigin",'Anonymous'); //设置图片跨域防止canvas生成内容时报错
    image.crossOrigin = ''
    image.src = url
    let name = fileName || new Date().getTime()
    image.onload = function () {
      let base64 = imgDOMToBase64(image) //图片转base64
      let file = base64ToFile(base64, name) //base64转File
      resolve(file)
    }
  })
}
/**
 * @description 将 img 标签转为 base64
 * @param {DOM} img img标签的dom元素
 * @returns base64
 */
function imgDOMToBase64(img) {
  let canvas = document.createElement('canvas')
  canvas.width = img.width
  canvas.height = img.height
  let ctx = canvas.getContext('2d')
  ctx.drawImage(img, 0, 0, img.width, img.height)
  let ext = img.src.substring(img.src.lastIndexOf('.') + 1).toLowerCase()
  let dataURL = canvas.toDataURL('image/' + ext)
  return dataURL
}

/**
 * @description 将base64转file
 * @param {String} base64 base64
 * @param {String} filename 文件名
 * @returns File文件
 */
function base64ToFile(base64, filename) {
  // 将base64按照 , 进行分割 将前缀  与后续内容分隔开
  let arr = base64.split(',')
  // 利用正则表达式 从前缀中获取图片的类型信息（image/png、image/jpeg、image/webp等）
  let mime = arr[0].match(/:(.*?);/)[1]
  // 从图片的类型信息中 获取具体的文件格式后缀（png、jpeg、webp）
  let suffix = mime.split('/')[1]
  // 使用atob()对base64数据进行解码  结果是一个文件数据流 以字符串的格式输出
  let bstr = atob(arr[1])
  // 获取解码结果字符串的长度
  let n = bstr.length
  // 根据解码结果字符串的长度创建一个等长的整形数字数组
  // 但在创建时 所有元素初始值都为 0
  let u8arr = new Uint8Array(n)
  // 将整形数组的每个元素填充为解码结果字符串对应位置字符的UTF-16 编码单元
  while (n--) {
    // charCodeAt()：获取给定索引处字符对应的 UTF-16 代码单元
    u8arr[n] = bstr.charCodeAt(n)
  }
  // 利用构造函数创建File文件对象
  // new File(bits, name, options)
  const file = new File([u8arr], `${filename}.${suffix}`, {
    type: mime,
  })
  // 将File文件对象返回给方法的调用者
  return file
}

/**
 * @description 将base64转blob
 * @param {String} base64 base64
 * @returns Blob
 */
function base64ToBlob(base64) {
  const arr = base64.split(',')
  const type = arr[0].match(/:(.*?);/)[1]
  const size = window.atob(arr[1])
  let n = size.length
  const u8arr = new Uint8Array(n)
  while (n--) {
    u8arr[n] = size.charCodeAt(n)
  }
  return new Blob([u8arr], { type })
}

/**
 * @description 将file转base64
 * @param {File} file file文件
 * @returns base64
 */
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    // 成功时返回base64
    reader.onload = () => resolve(reader.result)
    // 失败返回失败的信息
    reader.onerror = (error) => reject(error)
  })
}

/**
 * @description 将stream转base64
 * @param {Stream} stream 文件流
 * @param {String} type  MIME 类型
 * @returns Promise
 */
function streamToBase64(stream, type) {
  return new Promise((resolve, reject) => {
    let blob = new Blob([stream], { type })
    let fileReader = new FileReader()
    fileReader.readAsDataURL(blob)
    fileReader.onload = (e) => {
      resolve(e.target.result)
    }
  })
}

/**
 * @description 将blob转base64
 * @param {Blob} blob Blob文件
 * @returns Promise
 */
function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    let reader = new FileReader()
    reader.readAsDataURL(blob)
    reader.onload = function (e) {
      resolve(e.target.result)
    }
  })
}

export {
  imgToFile,
  base64ToFile,
  base64ToBlob,
  fileToBase64,
  streamToBase64,
  blobToBase64,
}