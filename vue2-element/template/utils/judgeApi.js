import { Message } from 'element-ui'

/**
 * @description 对api返回结果的处理
 * @param {any} res api返回结果
 * @returns res or Error
 */
async function judgeApi(res, key='status', value=200) {
  if (res[key] === value) {
    return res
  } else {
    Message({
      type: 'error',
      message: res.msg || res.message || '网络请求错误',
    })
    throw new Error(res.msg || res.message ||'网络请求异常')
  }
}

export { judgeApi }
