import { useRef } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { useTheme } from '@/store/theme/hook'
import { createStyle } from '@/utils/tools'
import { useI18n } from '@/lang'
import { BTN_WIDTH } from './Btn'
import PlayListPopup, { type PlayListPopupType } from '../../../../components/PlayListPopup'

export default () => {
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
        style={styles.playlistButton}
      >
        <View style={styles.playlistIcon}>
          <View style={styles.playlistLines}>
            {[0, 1, 2].map(line => <View key={line} style={{ ...styles.playlistLine, backgroundColor: theme['c-font-label'] }} />)}
          </View>
        </View>
      </TouchableOpacity>
      <PlayListPopup ref={popupRef} position="bottom" />
    </>
  )
}

const styles = createStyle({
  playlistButton: { width: BTN_WIDTH, height: BTN_WIDTH, marginLeft: 5, alignItems: 'center', justifyContent: 'center' },
  playlistIcon: { width: 24, height: 24, alignItems: 'center', justifyContent: 'center' },
  playlistLines: { width: 22, gap: 5 },
  playlistLine: { height: 2, borderRadius: 1 },
})
