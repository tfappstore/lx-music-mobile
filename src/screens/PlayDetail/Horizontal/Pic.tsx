import { memo, useEffect, useState } from 'react'
import { Platform, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
// import { useLayout } from '@/utils/hooks'
import { usePlayerMusicInfo } from '@/store/player/hook'
import { useWindowSize } from '@/utils/hooks'
import { useNavigationComponentDidAppear } from '@/navigation'
import { NAV_SHEAR_NATIVE_IDS } from '@/config/constant'
import { createStyle } from '@/utils/tools'
import { HEADER_HEIGHT } from './components/Header'
import { BTN_WIDTH } from './MoreBtn/Btn'
import { marginLeft } from './constant'
import Image from '@/components/common/Image'
import { useStatusbarHeight } from '@/store/common/hook'
import commonState from '@/store/common/state'


export default memo(({ componentId }: { componentId: string }) => {
  const musicInfo = usePlayerMusicInfo()
  const { width: winWidth, height: winHeight } = useWindowSize()
  const statusBarHeight = useStatusbarHeight()
  const insets = useSafeAreaInsets()

  const [animated, setAnimated] = useState(!!commonState.componentIds.playDetail)
  const [pic, setPic] = useState(musicInfo.pic)
  useEffect(() => {
    if (animated) setPic(musicInfo.pic)
  }, [musicInfo.pic, animated])

  useNavigationComponentDidAppear(componentId, () => {
    setAnimated(true)
  })

  const usableWidth = winWidth - (Platform.OS === 'ios' ? insets.left + insets.right : 0)
  const verticalInset = Platform.OS === 'ios' ? insets.top + insets.bottom : statusBarHeight
  const availableHeight = Math.max(winHeight - verticalInset - HEADER_HEIGHT, 160)
  const heightRatio = winHeight < 520 ? 0.52 : 0.62
  const contentHeightRatio = winHeight < 520 ? 0.56 : 0.66

  let imgWidth = Math.min((usableWidth * 0.45 - marginLeft - BTN_WIDTH) * 0.76, availableHeight * heightRatio)
  imgWidth -= imgWidth * (global.lx.fontSize - 1) * 0.3
  imgWidth = Math.max(imgWidth, 80)
  let contentHeight = availableHeight * contentHeightRatio
  contentHeight -= contentHeight * (global.lx.fontSize - 1) * 0.2
  contentHeight = Math.max(contentHeight, imgWidth)

  return (
    <View style={{ ...styles.container, height: contentHeight }}>
      <View style={{ ...styles.content, elevation: animated ? 3 : 0 }}>
        <Image url={pic} nativeID={NAV_SHEAR_NATIVE_IDS.playDetail_pic} style={{
          width: imgWidth,
          height: imgWidth,
          borderRadius: 2,
        }} />
      </View>
    </View>
  )
})

const styles = createStyle({
  container: {
    flexShrink: 1,
    flexGrow: 0,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: 'rgba(0,0,0,0.1)',
    overflow: 'hidden',
  },
  content: {
    // elevation: 3,
    backgroundColor: 'rgba(0,0,0,0)',
    borderRadius: 4,
  },
})
