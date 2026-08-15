/**
 * 根据数组对象中的某个key值删除数组元素
 * @param {Array} arr 数组对象
 * @param {String} key 对象中的key值
 * @param {String} value 要删除的value值
 * @returns arr 新的数组对象
 */
function delArrayByKey(arr,key,value) {
    for (var i = arr.length - 1; i >= 0; i--) {
        const e = arr[i]
        if (e[key] == value) {
          arr.splice(i, 1);
        }
    }
    return arr
}

export { delArrayByKey, sortArrayByDESC }
  