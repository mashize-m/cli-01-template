/**
 * @description 获取对象数组的重复元素/唯一元素，及坐标（通过obj的key值）
 * @param {Array} arr 待处理的数组
 * @param {String} k 数组对象的key值
 * @returns { repeatArr, onlyArr, repeatIndex, onlyIndex }
 */
function getArrayDuplEleByKey(arr, k) {
  let key = {} // 存储的 key 是k的value值，value是在indeces中对应数组的下标
  let indices = [] // [ [0], [1,3], [2]]这种结构
  arr.map((item, index) => {
    // 根据对应字段 分类（k）
    let type = item[k]
    let _index = key[type]
    if (_index !== undefined) {
      indices[_index].push(index)
    } else {
      key[type] = indices.length
      indices.push([index])
    }
  })

  // 归类结果
  let repeatArr = []
  let onlyArr = []
  let repeatIndex = []
  let onlyIndex = []
  // let result = []
  indices.map((item) => {
    item.map((index) => {
      // result.push(arr[index]) // 相同项排序在一起
      // 只要重复项
      if (item.length > 1) {
        repeatArr.push(arr[index])
        repeatIndex.push(index)
      }
      // 只要单独项
      if (item.length === 1) {
        onlyArr.push(arr[index])
        onlyIndex.push(index)
      }
    })
  })
  return { repeatArr, onlyArr, repeatIndex, onlyIndex }
}

/**
 * @description 根据key值和value值，在数组中查找元素
 * @param {Array} array 数据对象数组
 * @param {String} key 数组对象的key值    
 * @param {String} value 数组对象的value值
 * @returns 
 */
function findElementByKeyValue(array, key, value) {
  return array.find(obj => obj[key] === value);
}
export { getArrayDuplEleByKey, findElementByKeyValue }
