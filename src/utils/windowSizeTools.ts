import { Dimensions, StatusBar } from 'react-native'
import { getWindowSize as getWindowSizeRaw } from './nativeModules/utils'
// import { log } from './log'

export type SizeHandler = (size: { width: number, height: number }) => void
export const getWindowSize = async() => {
  return getWindowSizeRaw().then((size) => {
    const scale = Dimensions.get('window').scale
    size.width = size.width
    size.height = size.height
    return size
  })
}

const getInitialSize = () => {
  const window = Dimensions.get('window')
  return {
    width: Math.round(window.width),
    height: Math.round(window.height) + (StatusBar.currentHeight ?? 0),
  }
}

export const windowSizeTools = {
  size: getInitialSize(),
  listeners: [] as SizeHandler[],
  isListening: false,
  getSize() {
    return this.size
  },
  onSizeChanged(handler: SizeHandler) {
    this.listeners.push(handler)

    return () => {
      const index = this.listeners.indexOf(handler)
      if (index >= 0) this.listeners.splice(index, 1)
    }
  },
  async init() {
    if (!this.isListening) {
      this.isListening = true
      Dimensions.addEventListener('change', ({ window }) => {
        if (!window.width || !window.height) return
        this.setWindowSize(window.width, window.height + (StatusBar.currentHeight ?? 0))
      })
    }
    const size = await getWindowSize()
    // log.info('win size', size)
    if (size.width && size.height) {
      this.setWindowSize(size.width, size.height)
    } else {
      const initial = getInitialSize()
      // log.info('Dimensions window size', initial)
      this.setWindowSize(initial.width, initial.height)
    }
    // console.log('init windowSizeTools')
    return this.size
  },
  setWindowSize(width: number, height: number) {
    const nextWidth = Math.round(width)
    const nextHeight = Math.round(height)
    if (!nextWidth || !nextHeight) return
    if (this.size.width === nextWidth && this.size.height === nextHeight) return
    this.size = {
      width: nextWidth,
      height: nextHeight,
    }
    for (const handler of this.listeners) handler(this.size)
  },
}
