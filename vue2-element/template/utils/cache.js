class LocalCache {
  // 设置localStorage
  setCache(key, value) {
    window.localStorage.setItem(key, JSON.stringify(value))
  }

  // 获取localStorage
  getCache(key) {
    const value = window.localStorage.getItem(key)
    if (value) {
      return JSON.parse(value)
    }
  }

  // 将中文字符编码转变成ASCII字符序列
  setCacheZn(key, value) {
    window.localStorage.setItem(
      key,
      window.encodeURIComponent(JSON.stringify(value))
    )
  }

  getCacheZn(key) {
    const value = window.localStorage.getItem(key)
    if (value) {
      return JSON.parse(window.decodeURIComponent(value))
    }
  }

  // 加密：因为 btoa 仅支持 ASCII 字符序列，所以需要先使用 encodeURIComponent
  // btoa ：是binary to ascii，用于将binary的数据用ascii码表示，即Base64的编码过程
  setCacheZnEncode(key, value) {
    window.localStorage.setItem(
      key,
      window.btoa(window.encodeURIComponent(JSON.stringify(value)))
    )
  }

  // atob：是ascii to binary，用于将ascii码解析成binary数据，即Base64的解码过程。
  getCacheZnDecode(key) {
    const value = window.localStorage.getItem(key)
    if (value) {
      return JSON.parse(window.decodeURIComponent(window.atob(value)))
    }
  }

  // 删除localStorage
  deleteCache(key) {
    window.localStorage.removeItem(key)
  }

  // 清除所有localStorage
  clearCache() {
    window.localStorage.clear()
  }
}
const localCache = new LocalCache()
export { localCache }
