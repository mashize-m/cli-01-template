import { ElMessage } from "element-plus"

/**
 * @description 对api返回结果的处理
 * @param {any} res api返回结果
 * @returns res or Error
 */
async function judgeApi(res, key = "status", value: any = 200) {
  if (res[key] === value) {
    return res
  } else {
    ElMessage({
      type: "error",
      message: res.message || res.msg || "网络请求错误"
    })
    throw new Error(res.message || res.msg || "网络请求错误")
  }
}

export { judgeApi }
