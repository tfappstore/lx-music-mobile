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
import { isNativeThemeBgSupported } from '@/utils/nativeThemeBg'

interface Props {
  children: React.ReactNode
}

const BLUR_RADIUS = Math.max(scaleSizeAbsHR(18), 10)

export default ({ children }: Props) => {
  const theme = useTheme()
  const insets = useSafeAreaInsets()
  const pic = useBgPic()
  const horizontalInsetStyle = useMemo(() => (
    Platform.OS === 'ios'
      ? { paddingLeft: insets.left, paddingRight: insets.right }
      : null
  ), [insets.left, insets.right])

  const useNativeBg = isNativeThemeBgSupported && !!theme['bg-image']
  const themeComponent = useMemo(() => (
    <View style={{ flex: 1, overflow: 'hidden' }}>
      <ImageBackground
        style={[StyleSheet.absoluteFill, { backgroundColor: useNativeBg ? 'transparent' : theme['c-content-background'] }]}
        source={useNativeBg ? null : theme['bg-image']}
        resizeMode="cover"
      >
      </ImageBackground>
      <View style={[{ flex: 1, flexDirection: 'column', backgroundColor: useNativeBg ? 'transparent' : theme['c-main-background'] }, horizontalInsetStyle]}>
        {children}
      </View>
    </View>
  ), [children, theme, useNativeBg, horizontalInsetStyle])
  const picComponent = useMemo(() => {
    return (
      <View style={{ flex: 1, overflow: 'hidden' }}>
        <ImageBackground
          style={[StyleSheet.absoluteFill, { backgroundColor: theme['c-content-background'] }]}
          source={{ uri: pic!, headers: defaultHeaders }}
          resizeMode="cover"
          blurRadius={BLUR_RADIUS}
        >
          <View style={{ flex: 1, flexDirection: 'column', backgroundColor: theme['c-content-background'], opacity: 0.76 }}></View>
        </ImageBackground>
        <View style={[{ flex: 1, flexDirection: 'column' }, horizontalInsetStyle]}>
          {children}
        </View>
      </View>
    )
  }, [children, pic, theme, horizontalInsetStyle])

  return (
    <>
      <SizeView />
      {pic ? picComponent : themeComponent}
    </>
  )
}
