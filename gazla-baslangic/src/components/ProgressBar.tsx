import { useEffect, useState } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { cardColors, cardMetrics as m, motion, useTheme } from '@/theme';

type Props = {
  /** 0–1 arası ilerleme */
  value: number;
  /** Dolgu rengi (varsayılan Diken yeşili) */
  color?: string;
  /** Zemin rengi (varsayılan #F1E9DF; koyuda çizgi rengi) */
  trackColor?: string;
  /** Yükseklik (varsayılan 6); köşe yüksekliğin yarısı */
  height?: number;
  /** Verilirse ekran okuyucuya ilerleme çubuğu olarak okunur; yoksa süs sayılır */
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
};

// İnce ilerleme çubuğu (Today.dc.html görev kartı: 6 px, köşe 3, zemin #F1E9DF, dolgu #3BAE6A).
// Değer değişince dolgu kayarak dolar (ilk çizimde yerinde; yuvarlak uç korunsun diye ölçek değil kaydırma).
export function ProgressBar({ value, color, trackColor, height = m.progressHeight, accessibilityLabel, style }: Props) {
  const { scheme } = useTheme();
  const c = cardColors[scheme];
  const ratio = Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
  const shape = { height, borderRadius: height / 2 };
  const [width, setWidth] = useState(0);
  const shown = useSharedValue(ratio);
  useEffect(() => {
    shown.value = withTiming(ratio, motion.TIMING_PROGRESS);
  }, [ratio, shown]);
  const fillStyle = useAnimatedStyle(() => ({ transform: [{ translateX: -(1 - shown.value) * width }] }));

  return (
    <View
      accessible={!!accessibilityLabel}
      accessibilityRole={accessibilityLabel ? 'progressbar' : undefined}
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={accessibilityLabel ? { min: 0, max: 100, now: Math.round(ratio * 100) } : undefined}
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
      style={[styles.track, shape, { backgroundColor: trackColor ?? c.progressTrack }, style]}>
      {width > 0 ? (
        <Animated.View style={[shape, styles.fill, { backgroundColor: color ?? c.progressFill }, fillStyle]} />
      ) : (
        <View style={[shape, { width: `${ratio * 100}%`, backgroundColor: color ?? c.progressFill }]} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    overflow: 'hidden',
  },
  fill: {
    width: '100%',
  },
});
