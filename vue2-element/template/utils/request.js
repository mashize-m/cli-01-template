// axios 请求封装
import axios from 'axios'
import { getParamByUrl } from '@/utils/getParamByUrl'

const baseURL = process.env.NODE_ENV === 'development' ? '' : ''

const instance = axios.create({
  // 创建axios实例，在这里可以设置请求的默认配置
  baseURL,
  headers: {},
  timeout: 200000, // 设置超时时间
  withCredentials: true, // 允许跨域携带cookie
})

// request
instance.interceptors.request.use(
  config => {
    let token = getParamByUrl('token') || localStorage.getItem('access_token') || localStorage.getItem('token') ||  config.token || ''
    config.headers['X-Gisq-Token'] = 'Bearer ' + token
    config.headers['token'] = token
    return config
  },
  error => {
    return Promise.reject(error)
  }
)
// response
instance.interceptors.response.use(
  async (response) => {
    if (response.config.responseType === 'blob') {
      const contentType = response.headers['content-type']
      // 如果返回的是 JSON（说明有错误）
      if (contentType && contentType.includes('application/json')) {
        // 将 blob 转换为 text 并解析 JSON
        const text = await new Response(response.data).text()
        const errorData = JSON.parse(text)
        return errorData
      }
      return response
    } else {
      return response.data
    }
  },
  (error) => {
    return Promise.reject(error)
  }
)

/* 统一封装get请求 */
// 文件流时：config：{responseType: 'blob'}
export const get = (url, params, config) => {
  return new Promise((resolve, reject) => {
    instance({
      method: 'get',
      url,
      params,
      ...config,
    })
      .then((response) => {
        resolve(response)
      })
      .catch((error) => {
        reject(error)
      })
  })
}

/* 统一封装post请求  */
// 文件流时：post方式，form-data传参，（一般用get比较多）
// demo：post(url, data, {responseType: 'blob', headers：{'Content-Type': 'multipart/form-data;'}})
export const post = (url, data, config) => {
  return new Promise((resolve, reject) => {
    instance({
      method: 'post',
      url,
      data,
      ...config,
    })
      .then((response) => {
        resolve(response)
      })
      .catch((error) => {
        reject(error)
      })
  })
}
/* formData请求  */
export const postFormData = (url,data,config = {
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
  }
) => {
  return new Promise((resolve, reject) => {
    instance({
      method: 'post',
      url,
      data,
      ...config,
    })
      .then((response) => {
        resolve(response)
      })
      .catch((error) => {
        reject(error)
      })
  })
}
/* 统一封装put请求  */
export const put = (url, data, config) => {
  return new Promise((resolve, reject) => {
    instance({
      method: 'put',
      url,
      data,
      ...config,
    })
      .then((response) => {
        resolve(response)
      })
      .catch((error) => {
        reject(error)
      })
  })
}
/* 统一封装del请求  */
export const del = (url, params, config) => {
  return new Promise((resolve, reject) => {
    instance({
      method: 'get',
      url,
      params,
      ...config,
    })
      .then((response) => {
        resolve(response)
      })
      .catch((error) => {
        reject(error)
      })
  })
}
