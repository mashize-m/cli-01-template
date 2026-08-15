/**
 * @description 根据数组对象的key值判断2个数组是否存在交集，并返回交集数组
 * @param {Array1} arr1 第一个数组对象
 * @param {Array2} arr2 第二个数组对象
 * @param {String} key 数组对象的key值
 * @returns newArray
 */
function intersection(arr1, arr2, key) {
  let obj = {}
  arr1.forEach((item) => {
    obj[item[key]] = true
  })
  let newArray = arr2.filter((item) => {
    return obj[item[key]]
  })
  return newArray
}

/**
 * @description 根据数组对象的key值判断2个数组是否存在差集，并返回2个数组差集
 * @param {Array1} arr1 第一个数组对象
 * @param {Array2} arr2 第二个数组对象
 * @param {String} key 数组对象的key值
 * @returns { newArr1, newArr2 }
 */
function diff(arr1, arr2, key) {
  let obj1 = {}
  let obj2 = {}
  arr1.forEach((item) => {
    obj1[item[key]] = true
  })
  arr2.forEach((item) => {
    obj2[item[key]] = true
  })
  let newArr1 = arr1.filter((item) => {
    return !obj2[item[key]]
  })
  let newArr2 = arr2.filter((item) => {
    return !obj1[item[key]]
  })
  return { newArr1, newArr2 }
}

export { intersection, diff }
