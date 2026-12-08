/**
 * Created by qianxin on 17/6/1.
 * 屏幕工具类
 * ui设计基准,iphone 6
 * width:375
 * height:667
 */
import { Dimensions, PixelRatio } from 'react-native'
import { windowSizeTools } from './windowSizeTools'

// 高保真的宽度和高度
const designWidth = 375.0
const designHeight = 667.0

let screenW = designWidth
let screenH = designHeight
let fontScale = PixelRatio.getFontScale()
let pixelRatio = PixelRatio.get()
let screenPxW = PixelRatio.getPixelSizeForLayoutSize(screenW)
let screenPxH = PixelRatio.getPixelSizeForLayoutSize(screenH)
let scaleW = screenPxW / designWidth
let scaleH = screenPxH / designHeight
let scale = Math.min(scaleW, scaleH, 3.1)

const updateScreenMetrics = (size?: { width: number, height: number }) => {
  const win = size && size.width && size.height
    ? size
    : (windowSizeTools.getSize().width ? windowSizeTools.getSize() : Dimensions.get('window'))
  let w = win.width || designWidth
  let h = win.height || designHeight
  if (w > h) {
    const temp = w
    w = h
    h = temp
  }
  screenW = w
  screenH = h
  fontScale = PixelRatio.getFontScale()
  pixelRatio = PixelRatio.get()
  screenPxW = PixelRatio.getPixelSizeForLayoutSize(screenW)
  screenPxH = PixelRatio.getPixelSizeForLayoutSize(screenH)
  scaleW = screenPxW / designWidth
  scaleH = screenPxH / designHeight
  scale = Math.min(scaleW, scaleH, 3.1)
}

updateScreenMetrics()
windowSizeTools.onSizeChanged(updateScreenMetrics)

/**
 * 设置text
 * @param size  px
 * @returns dp
 */
export function getTextSize(size: number) {
  // console.log('screenW======' + screenW)
  // console.log('screenPxW======' + screenPxW)
  let scaleWidth = screenW / designWidth
  let scaleHeight = screenH / designHeight
  // console.log(scaleWidth, scaleHeight)
  let scale = Math.min(scaleWidth, scaleHeight, 1.3)
  size = Math.floor(size * scale / fontScale)
  // console.log(size)
  return size
}
export function setSpText(size: number) {
  return getTextSize(size) * global.lx.fontSize
}

/**
 * 设置高度
 * @param size  px
 * @returns dp
 */
export function scaleSizeH(size: number) {
  // console.log(screenPxH / designHeight)
  // let scaleHeight = size * Math.min(screenPxH / designHeight, 3.1)
  let scaleHeight = size * scale
  size = Math.floor(scaleHeight / pixelRatio)
  return size * global.lx.fontSize
}

/**
 * 设置宽度
 * @param size  px
 * @returns dp
 */
export function scaleSizeW(size: number) {
  // console.log(screenPxW / designWidth)
  // let scaleWidth = size * Math.min(screenPxW / designWidth, 3.1)
  let scaleWidth = size * scale
  size = Math.floor(scaleWidth / pixelRatio)
  return size * global.lx.fontSize
}


export const scaleSizeWR = (size: number) => {
  return size * 2 - scaleSizeW(size)
}

export const scaleSizeHR = (size: number) => {
  return size * 2 - scaleSizeH(size)
}

export const scaleSizeAbsHR = (size: number) => {
  let scaleHeight = size * scale
  return size * 2 - Math.floor(scaleHeight / pixelRatio)
}
