/**
 * Basınca hafifçe küçülen dokunma alanı (0.96, aşmasız yay; bırakınca geri döner, yarıda bırakılınca da).
 * Kart, satır, karo ve ikon butonları bunu kullanır. `haptic` verilirse dokunuşta titreşir; pasifken ne küçülür
 * ne titreşir. Stil fonksiyonu (`({ pressed }) => …`) desteklenir. "Hareketi azalt"ta küçülme yok.
 */
import { forwardRef, useState, type ComponentRef, type ReactNode } from 'react';
import { Pressable, type PressableProps, type PressableStateCallbackType, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';

import { lightHaptic, mediumHaptic, selectionHaptic } from '@/media/haptics';
import { motion } from '@/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type PressHaptic = 'light' | 'medium' | 'selection';

const HAPTICS: Record<PressHaptic, () => void> = { light: lightHaptic, medium: mediumHaptic, selection: selectionHaptic };

export type PressableScaleProps = Omit<PressableProps, 'style' | 'children'> & {
  style?: StyleProp<ViewStyle> | ((state: PressableStateCallbackType) => StyleProp<ViewStyle>);
  children?: ReactNode | ((state: PressableStateCallbackType) => ReactNode);
  /** Dokunuşta titreşim türü (varsayılan yok) */
  haptic?: PressHaptic;
  /** Küçülme yok (yalnızca titreşim/stil) */
  static?: boolean;
  /** Küçülme oranı (varsayılan 0.96; 0.95'ten küçük verme) */
  scaleTo?: number;
};

export const PressableScale = forwardRef<ComponentRef<typeof Pressable>, PressableScaleProps>(function PressableScale(
  { style, haptic, static: isStatic, scaleTo = motion.PRESS_SCALE, onPressIn, onPressOut, onPress, disabled, ...rest },
  ref,
) {
  const reduced = useReducedMotion();
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const still = isStatic || reduced || !!disabled;
  // Stil fonksiyonu için basılı durumu burada tutulur (animasyonlu bileşen stil fonksiyonunu çözmez)
  const [pressed, setPressed] = useState(false);
  const resolved = typeof style === 'function' ? style({ pressed }) : style;

  return (
    <AnimatedPressable
      ref={ref}
      disabled={disabled}
      onPressIn={(e) => {
        if (!still) scale.value = withTiming(scaleTo, { duration: motion.PRESS_IN_MS });
        if (typeof style === 'function') setPressed(true);
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        if (!still) scale.value = withSpring(1, motion.SPRING);
        if (typeof style === 'function') setPressed(false);
        onPressOut?.(e);
      }}
      onPress={(e) => {
        if (haptic && !disabled) HAPTICS[haptic]();
        onPress?.(e);
      }}
      style={[resolved, animated]}
      {...rest}
    />
  );
});
