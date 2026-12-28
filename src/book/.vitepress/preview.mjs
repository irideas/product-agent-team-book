// 保留 Vite 多页预览机制的实际配置；无新书时不启动预览或消费上一版输出。
export const bookPreviewConfig = { appType: 'mpa' }
export default () => {
  throw new Error('No accepted new book source: book preview is unavailable on the engineering foundation.')
}
