import { memo, useRef } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { useTheme } from '@/store/theme/hook'
import { createStyle } from '@/utils/tools'
import { useI18n } from '@/lang'
import { BTN_WIDTH } from './Btn'
import PlayListPopup, { type PlayListPopupType } from '../../components/PlayListPopup'

export default memo(() => {
  const popupRef = useRef<PlayListPopupType>(null)
  const theme = useTheme()
  const t = useI18n()

  const show = () => {
    popupRef.current?.show()
  }

  return (
    <>
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel={t('play_detail_playlist_title')}
        activeOpacity={0.5}
        onPress={show}
        style={{ ...styles.controlBtn, width: BTN_WIDTH, height: BTN_WIDTH }}
      >
        <View style={styles.playlistIcon}>
          <View style={styles.playlistLines}>
            {[0, 1, 2].map(line => (
              <View key={line} style={{ ...styles.playlistLine, backgroundColor: theme['c-550'] }} />
            ))}
          </View>
        </View>
      </TouchableOpacity>
      <PlayListPopup ref={popupRef} position="left" />
    </>
  )
})

const styles = createStyle({
  controlBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    shadowOpacity: 1,
    textShadowRadius: 1,
  },
  playlistIcon: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playlistLines: {
    width: 18,
    gap: 4.5,
  },
  playlistLine: {
    height: 2,
    borderRadius: 1,
  },
})
