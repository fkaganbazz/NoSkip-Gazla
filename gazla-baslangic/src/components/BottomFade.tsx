/**
 * Ekran altındaki yüzen butonun arkası: içerik kaydıkça butonla çakışmasın diye zeminin rengine yumuşak geçiş
 * (üstte `fade` kadar saydamdan opağa, altı tam zemin). Dokunuşları geçirir.
 */
import { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { useTheme } from '@/theme';

type Props = {
  /** Toplam yükseklik (buton + alt boşluk + geçiş) */
  height: number;
  /** Üstteki geçişin yüksekliği */
  fade?: number;
  /** Zemin rengi (varsayılan ekran zemini) */
  color?: string;
};

export function BottomFade({ height, fade = 28, color }: Props) {
  const { colors } = useTheme();
  const bg = color ?? colors.background;
  const id = `bf${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <View pointerEvents="none" style={[styles.wrap, { height }]}>
      <Svg width="100%" height={fade}>
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={bg} stopOpacity={0} />
            <Stop offset="1" stopColor={bg} stopOpacity={1} />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height={fade} fill={`url(#${id})`} />
      </Svg>
      <View style={[styles.solid, { backgroundColor: bg }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  solid: {
    flex: 1,
  },
});
