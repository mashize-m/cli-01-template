/**
 * @description 数组对象根据Key值进行去重，返回去重后的新数组。
 * @param {Array} arr 待去重的数组
 * @param {String} key 数组对象的key值，去重的依据
 * @returns newArray
 */
function unipArrayByKey(arr, key) {
  let arr1 = [] //存不重复的key值
  let newArr = [] //存新数组
  for (let i in arr) {
    if (arr1.indexOf(arr[i][key]) === -1) {
      arr1.push(arr[i][key])
      newArr.push(arr[i])
    }
  }
  return newArr
}

/**
 * @description 数组对象去重相同对象。
 * @param {Array} arr 待去重的数组
 * @returns 去重后的新数组
 */
function unipArraySameObj(arr) {
  let newArr = [] //存新数组
  let obj = {} //存处理后转成字符串的对象
  for (let i = 0; i < arr.length; i++) {
    let keys = Object.keys(arr[i])
    let str = ''
    for (let j = 0; j < keys.length; j++) {
      str += JSON.stringify(keys[j])
      str += JSON.stringify(arr[i][keys[j]])
    }
    if (!obj.hasOwnProperty(str)) {
      newArr.push(arr[i])
      obj[str] = true
    }
  }
  return newArr
}


export { unipArrayByKey, unipArraySameObj }
