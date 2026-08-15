// 示例：
// let obj = { a: { b: { c: 'value' } } };
// let propName = 'a.b.c';
// let value = getNestedProp(obj, propName);
// console.log(value); // 输出 'value'

/**
 * 
 * @param {Object} obj 数组中的object对象
 * @param {String} path parentKey的字符串，用.分割。例如： 'a.b.c';
 * @returns obj【key】对应的值
 */
function getNestedProp(obj, path) {
  const props = path.split('.');
  let value = obj;
  for (let i = 0; i < props.length; i++) {
    if (value === undefined || value === null) return undefined;
    value = value[props[i]];
  }
  return value;
}


/**
 * @description 将数组转为Tree数据
 * @param {Array} list 一维数组
 * @param {String} parentKey 父子节点关联的字段key值
 * @param {String} rootValue 根节点的parentKey对应的value
 * @returns newArr
 */
function array2tree(list, parentKey, rootValue) {
  const deepList = JSON.parse(JSON.stringify(list)) // 深拷贝
  const arr = []
  deepList.forEach((item) => {
    if (item[parentKey] === rootValue) {
      const children = array2tree(deepList, parentKey, item.id)
      children.length ? (item.children = children) : false
      // item.children = children // 如果希望每个item都有children属性, 可以直接赋值
      arr.push(item)
    }
  })
  return arr
}

/**
 * @description 将tree数组转为一维数组，并返回新的数组
 * @param {Array} treeData tree数组
 * @param {String} childKey tree数组中children的key值
 * @returns newArray
 */
function tree2array(treeData, childKey) {
  let tree = JSON.parse(JSON.stringify(treeData))
  let list = []
  const expanded = (datas, parentName) => {
    if (datas && datas.length > 0) {
      datas.forEach((e) => {
        const obj = { ...e, parentName }
        if (obj[childKey]) delete obj[childKey]
        list.push(obj)
        expanded(e[childKey], e.name)
      })
    }
  }
  expanded(tree, '')
  return list
}


export { array2tree, tree2array }
