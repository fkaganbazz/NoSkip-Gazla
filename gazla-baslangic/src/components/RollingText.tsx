/**
 * Değeri değişince kayan metin: eski değer yukarı kayıp söner, yenisi alttan gelir (sayaç, "1/3 tamam", seri sayısı,
 * kahraman kart başlığı). Eski değer akış dışında (üstte, mutlak) çizilir; yer yalnızca yeni değer kadar kaplanır,
 * bu yüzden geçişte düzen kaymaz. İlk çizimde animasyon yok; "hareketi azalt"ta yalnızca değişir.
 */
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

const IN_MS = 260;
const OUT_MS = 160;
const SHIFT = 8;

type Props = {
  value: string;
  style?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  numberOfLines?: number;
};

export function RollingText({ value, style, containerStyle, numberOfLines = 1 }: Props) {
  const reduced = useReducedMotion();
  const [prev, setPrev] = useState<string | null>(null);
  const last = useRef(value);
  const t = useSharedValue(1);

  useEffect(() => {
    if (last.current === value) return;
    const old = last.current;
    last.current = value;
    if (reduced) return;
    setPrev(old);
    t.value = 0;
    t.value = withTiming(1, { duration: IN_MS, easing: Easing.out(Easing.cubic) });
    const id = setTimeout(() => setPrev(null), IN_MS);
    return () => clearTimeout(id);
  }, [value, reduced, t]);

  const inStyle = useAnimatedStyle(() => ({
    opacity: t.value,
    transform: [{ translateY: (1 - t.value) * SHIFT }],
  }));
  const outStyle = useAnimatedStyle(() => {
    const p = Math.min(1, (t.value * IN_MS) / OUT_MS);
    return { opacity: 1 - p, transform: [{ translateY: -p * SHIFT }] };
  });

  return (
    <View style={[styles.clip, containerStyle]}>
      <Animated.Text numberOfLines={numberOfLines} style={[style, inStyle]}>
        {value}
      </Animated.Text>
      {prev !== null && (
        <Animated.Text
          numberOfLines={numberOfLines}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={[style, styles.prev, outStyle]}>
          {prev}
        </Animated.Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // Kayan değerler kutunun dışına taşmasın
  clip: {
    overflow: 'hidden',
  },
  prev: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
  },
});
