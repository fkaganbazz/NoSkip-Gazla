import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  FadeIn,
  FadeInDown,
  ReduceMotion,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
  ZoomIn,
} from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';

import Diken from '@/components/Diken';
import SpeechBubble from '@/components/SpeechBubble';
import { useT } from '@/i18n';
import { motion, useTheme } from '@/theme';
import { onboardingColors, onboardingMetrics as m } from '@/theme/onboarding';

/** Sanat alanı tasarımda y 100–494; içindeki öğeler bu alana göre konumlanır */
const ART_HEIGHT = m.welcomeArtBottom - m.welcomeArtTop;
const y = (designTop: number) => designTop - m.welcomeArtTop;

// Karşılamanın giriş anı: halkalar açılır → Diken aşağıdan yükselir → parıltılar → balon "pop" (sonra sayfa, welcome.tsx)
const RING = (delay: number) => ZoomIn.duration(520).delay(delay).easing(Easing.out(Easing.cubic)).reduceMotion(ReduceMotion.System);
const RISE = FadeInDown.springify()
  .damping(18)
  .stiffness(140)
  .delay(140)
  .withInitialValues({ transform: [{ translateY: 48 }] })
  .reduceMotion(ReduceMotion.System);
const SPARKLE = FadeIn.duration(600).delay(420).reduceMotion(ReduceMotion.System);
const BUBBLE = ZoomIn.springify().damping(16).stiffness(220).delay(620).reduceMotion(ReduceMotion.System);

/** El sallayan Diken'in hafif salınımı (giriş bittikten sonra, ±2°; "hareketi azalt"ta yok) */
function useSway() {
  const reduced = useReducedMotion();
  const angle = useSharedValue(0);
  useEffect(() => {
    if (reduced) return;
    angle.value = withDelay(
      1100,
      withRepeat(withTiming(1, { duration: 1600, easing: Easing.inOut(Easing.sin) }), -1, true),
    );
    return () => cancelAnimation(angle);
  }, [reduced, angle]);
  return useAnimatedStyle(() => ({ transform: [{ rotate: `${angle.value * 4 - 2}deg` }] }));
}

type Props = {
  /** Sanatın üstünde logo için ayrılan yükseklik */
  reservedTop: number;
};

// Karşılama ekranının yeşil üst alanı: halkalar, parıltılar, konuşma balonu ve el sallayan Diken
// (Main.dc.html). Alt sayfanın hemen üstüne oturur; kısa ekranlarda alttan küçülür.
export default function WelcomeArt({ reservedTop }: Props) {
  const { scheme } = useTheme();
  const t = useT();
  const c = onboardingColors[scheme];
  const [height, setHeight] = useState(0);
  const scale = height > 0 ? Math.min(1, (height - reservedTop) / ART_HEIGHT) : 1;
  const sway = useSway();

  return (
    <View style={styles.area} onLayout={(e) => setHeight(e.nativeEvent.layout.height)}>
      <View style={[styles.art, { transform: [{ scale: Math.max(scale, 0.5) }] }]}>
        <Animated.View
          entering={RING(0)}
          style={[
            styles.circle,
            {
              left: m.circleOuter.left,
              top: y(m.circleOuter.top),
              width: m.circleOuter.size,
              height: m.circleOuter.size,
              borderRadius: m.circleOuter.size / 2,
              backgroundColor: c.welcomeCircleOuter,
            },
          ]}
        />
        <Animated.View
          entering={RING(80)}
          style={[
            styles.circle,
            {
              left: m.circleInner.left,
              top: y(m.circleInner.top),
              width: m.circleInner.size,
              height: m.circleInner.size,
              borderRadius: m.circleInner.size / 2,
              backgroundColor: c.welcomeCircleInner,
            },
          ]}
        />

        {/* Parıltılar: tasarımdaki 390×500 SVG'nin sanat alanına düşen kısmı */}
        <Animated.View entering={SPARKLE} style={styles.sparkles}>
        <Svg
          width={m.welcomeFrameWidth}
          height={ART_HEIGHT}
          viewBox={`0 ${m.welcomeArtTop} ${m.welcomeFrameWidth} ${ART_HEIGHT}`}
          style={styles.sparkles}>
          <Path
            d="M52 250 L55.5 260.5 L66 264 L55.5 267.5 L52 278 L48.5 267.5 L38 264 L48.5 260.5 Z"
            fill={c.sparkleYellow}
          />
          <Path
            d="M338 176 L340.8 184.2 L349 187 L340.8 189.8 L338 198 L335.2 189.8 L327 187 L335.2 184.2 Z"
            fill={c.sparkleYellow}
          />
          <Path
            d="M344 350 L346 356 L352 358 L346 360 L344 366 L342 360 L336 358 L342 356 Z"
            fill={c.sparkleLight}
            opacity={0.8}
          />
          <Circle cx={84} cy={400} r={4} fill={c.sparkleLight} opacity={0.55} />
          <Circle cx={312} cy={262} r={3} fill={c.sparkleLight} opacity={0.55} />
          <Circle cx={36} cy={150} r={3} fill={c.sparkleLight} opacity={0.45} />
        </Svg>
        </Animated.View>

        {/* Yeşil zemin koyu modda da yeşil: balon beyaz kalır */}
        <Animated.View entering={BUBBLE} style={[styles.bubble, styles.bubbleOrigin]}>
          <SpeechBubble tail="bottom-right" shadow="deep" tone="light">
            {t.onboarding.welcome.bubble}
          </SpeechBubble>
        </Animated.View>

        <Animated.View entering={RISE} style={styles.diken}>
          <Animated.View style={[styles.swayOrigin, sway]}>
            <Diken mood="selam" stage="tam" size={m.welcomeDiken.size} />
          </Animated.View>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  area: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  art: {
    width: m.welcomeFrameWidth,
    height: ART_HEIGHT,
    transformOrigin: 'bottom',
  },
  circle: {
    position: 'absolute',
  },
  sparkles: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
  bubble: {
    position: 'absolute',
    left: m.bubble.left,
    top: y(m.bubble.top),
    width: m.bubble.width,
  },
  diken: {
    position: 'absolute',
    left: m.welcomeDiken.left,
    top: y(m.welcomeDiken.top),
  },
  // Balon kuyruğunun ucundan (sağ alt) büyür
  bubbleOrigin: {
    transformOrigin: 'right bottom',
  },
  // Diken saksısının dibinden salınır
  swayOrigin: {
    transformOrigin: '50% 100%',
  },
});
