// import { useEffect, useState } from 'react'
import { Platform, StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useTheme } from '@/store/theme/hook'
import ImageBackground from '@/components/common/ImageBackground'
import { useMemo } from 'react'
import { scaleSizeAbsHR } from '@/utils/pixelRatio'
import { defaultHeaders } from './common/Image'
import SizeView from './SizeView'
import { useBgPic } from '@/store/common/hook'
import { DARK_BG_IMAGE_OPACITY, isNativeThemeBgSupported } from '@/utils/nativeThemeBg'

interface Props {
  children: React.ReactNode
}

const BLUR_RADIUS = Math.max(scaleSizeAbsHR(18), 10)
const MIN_IOS_TOP_INSET = 24

export default ({ children }: Props) => {
  const theme = useTheme()
  const insets = useSafeAreaInsets()
  const pic = useBgPic()
  const insetStyle = useMemo(() => (
    Platform.OS === 'ios'
      ? {
          paddingTop: Math.max(0, MIN_IOS_TOP_INSET - insets.top),
          paddingLeft: insets.left,
          paddingRight: insets.right,
        }
      : null
  ), [insets.left, insets.right, insets.top])

  const useNativeBg = isNativeThemeBgSupported && !!theme['bg-image']
  const themeComponent = useMemo(() => (
    <View style={{ flex: 1, overflow: 'hidden' }}>
      <ImageBackground
        style={[StyleSheet.absoluteFill, { backgroundColor: useNativeBg ? 'transparent' : theme['c-content-background'] }]}
        imageStyle={!useNativeBg && theme.isDark ? { opacity: DARK_BG_IMAGE_OPACITY } : undefined}
        source={useNativeBg ? null : theme['bg-image']}
        resizeMode="cover"
      >
      </ImageBackground>
      <View style={[{ flex: 1, flexDirection: 'column', backgroundColor: useNativeBg ? 'transparent' : theme['c-main-background'] }, insetStyle]}>
        {children}
      </View>
    </View>
  ), [children, theme, useNativeBg, insetStyle])
  const picComponent = useMemo(() => {
    return (
      <View style={{ flex: 1, overflow: 'hidden' }}>
        <ImageBackground
          style={[StyleSheet.absoluteFill, { backgroundColor: theme['c-content-background'] }]}
          source={{ uri: pic!, headers: defaultHeaders }}
          resizeMode="cover"
          blurRadius={BLUR_RADIUS}
        >
          <View style={{ flex: 1, flexDirection: 'column', backgroundColor: theme['c-content-background'], opacity: theme.isDark ? 0.84 : 0.76 }}></View>
        </ImageBackground>
        <View style={[{ flex: 1, flexDirection: 'column' }, insetStyle]}>
          {children}
        </View>
      </View>
    )
  }, [children, pic, theme, insetStyle])

  return (
    <>
      <SizeView />
      {pic ? picComponent : themeComponent}
    </>
  )
}
