// 引入mitt
import mitt from 'mitt'

// 创建emitter
const emitter = mitt()

// 发送事件
function sendEmitter(event: string, params?: any) {
  emitter.emit(event, params)
}

// 接收事件
function receiveEmitter(event: string, callback: any) {
  emitter.on(event, callback)
}

// 移除监听
function clearEmitter(event: string) {
  emitter.off(event)
}

// 移除所有监听
function clearAllEmitter() {
  emitter.all.clear()
}

// 创建并暴露mitt
// export default emitter
export { sendEmitter, receiveEmitter, clearEmitter, clearAllEmitter }
