import dayjs from 'dayjs'
var utc = require('dayjs/plugin/utc')
dayjs.extend(utc)

const DATE_TIME_FORMAT = 'YYYY-MM-DD HH:mm:ss'

// 日期格式化：中国标准时间（GMT）、国际统一时间（UTC）、13时间戳，10位时间戳都可以
// add8Hours：是否加8小时（东8区），默认false
const dateFormat = function (time, format = DATE_TIME_FORMAT, add8Hours = false) {
  if (typeof time === 'number' && time.toString().length === 10) {
    return dayjs.unix(time).format(format)
  } else if (typeof time === 'string' && time.indexOf('T') !== -1) {
    return add8Hours ? dayjs.utc(time).local().format(format) :dayjs.utc(time).format(format)
  } else {
    return dayjs(time).format(format)
  }
}

/// 转utc格式：2023-06-13T15:29:47Z
const toUTC = function (time) {
  return dayjs(dateFormat(time)).utc(true).format()
}
// 转13位时间戳格式：1686641387000
const toTimeStamp13 = function (time) {
  return dayjs(dateFormat(time)).valueOf()
}
// 转10位时间戳格式：1686641387
const toTimeStamp10 = function (time) {
  return dayjs(dateFormat(time)).unix()
}
// 转GMT中国标准时间格式：Tue Jun 13 2023 15:29:47 GMT+0800 (中国标准时间)
const toGMT = function (time) {
  return dayjs(dateFormat(time)).toDate()
}

export { dateFormat, toUTC, toTimeStamp13, toTimeStamp10, toGMT }
