// 快速构建平台加密解密
import CryptoJS from 'crypto-js'

// 加密
const encryptionData = (word) => {
  // 这里要加.Base64。网上大多数例子都没有，否则和后端加密不同，解析不出来，坑的1b
  const key1 = CryptoJS.enc.Base64.stringify(
    CryptoJS.enc.Utf8.parse('gisq39561c9fe068')
  )
  const key = CryptoJS.enc.Base64.parse(key1)
  const iv = key

  const srcs = CryptoJS.enc.Utf8.parse(word)
  // 加密模式cbc，补码Pkcs7，其实就是PKCS5Padding，都是和后端的加密模式对应的
  const encrypted = CryptoJS.AES.encrypt(srcs, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  })

  // 这里返回大小写随意，都能解析出来，统一点就用小写
  const hexStr = encrypted.ciphertext.toString().toLowerCase()

  return hexStr
}
// 解密
const decryptData = (word) => {
  const wordx = word.replace(/\s/g, '')
  const key1 = CryptoJS.enc.Base64.stringify(
    CryptoJS.enc.Utf8.parse('gisq39561c9fe068')
  )
  const key = CryptoJS.enc.Base64.parse(key1)
  const iv = key
  const encrypted = CryptoJS.AES.decrypt(wordx, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  })
  return encrypted.toString(CryptoJS.enc.Utf8)
}

export { encryptionData, decryptData }
