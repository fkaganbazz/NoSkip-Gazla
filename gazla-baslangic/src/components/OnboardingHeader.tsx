/**
 * Onboarding adım başlığı — PickChallenge, SignIn, Profile, InviteFriends, NotifPermission (dc.html):
 * 44 px geri butonu + 4 parçalı ilerleme (8 yükseklik, köşe 4, dolu #1F7A45, boş #E3D8CC) + "n/4".
 */
import { useEffect } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

import { IconButton } from '@/components/ui';
import { useT } from '@/i18n';
import { componentColors, componentMetrics as cm, componentTypography as ct, useTheme, motion } from '@/theme';

type Props = {
  /** 1–4 */
  step: number;
  /** Bulunulan adımın yarısı dolu (SignIn 2/4) */
  half?: boolean;
  /** Yoksa geri butonunun yeri boş kalır (ör. profil tamamlandıktan sonra geri dönülmez) */
  onBack?: () => void;
  /** permission: yeşil zeminli bildirim izni ekranı (geri kenarı #D5EBDD, etiket #3F3358) */
  tone?: 'default' | 'permission';
  style?: StyleProp<ViewStyle>;
};

export default function OnboardingHeader({ step, half = false, onBack, tone = 'default', style }: Props) {
  const { scheme } = useTheme();
  const t = useT();
  const c = componentColors[scheme];
  const permission = tone === 'permission';

  return (
    <View style={[styles.row, style]}>
      {onBack ? (
        <IconButton
          icon="back"
          accessibilityLabel={t.common.back}
          onPress={onBack}
          style={permission && { borderColor: c.permissionBackBorder }}
        />
      ) : (
        <View style={styles.backSpace} />
      )}

      <View
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={t.components.onboardingStep(step, cm.stepCount)}
        accessibilityValue={{ min: 1, max: cm.stepCount, now: step }}
        style={styles.steps}>
        {Array.from({ length: cm.stepCount }, (_, i) => {
          const current = i === step - 1;
          const filled = i < step - 1 || (current && !half);
          // Bu adımın parçası açılışta dolar (önceki adımlar dolu gelir)
          if (current) {
            return (
              <View key={i} style={[styles.step, { backgroundColor: c.stepEmpty }]}>
                <StepFill ratio={half ? 0.5 : 1} color={c.stepFilled} />
              </View>
            );
          }
          return <View key={i} style={[styles.step, { backgroundColor: filled ? c.stepFilled : c.stepEmpty }]} />;
        })}
      </View>

      <Text
        importantForAccessibility="no"
        accessibilityElementsHidden
        style={[ct.stepLabel, styles.label, { color: permission ? c.stepLabelPermission : c.stepLabel }]}>
        {step}/{cm.stepCount}
      </Text>
    </View>
  );
}

/** Adım parçasının dolumu: soldan büyür (aşmasız) */
function StepFill({ ratio, color }: { ratio: number; color: string }) {
  const fill = useSharedValue(0);
  useEffect(() => {
    fill.value = withDelay(120, withTiming(ratio, motion.TIMING_PROGRESS));
  }, [ratio, fill]);
  const style = useAnimatedStyle(() => ({ transform: [{ scaleX: fill.value }] }));
  return <Animated.View style={[styles.fill, { backgroundColor: color }, style]} />;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: cm.headerGap,
  },
  backSpace: {
    width: cm.iconButton,
    height: cm.iconButton,
  },
  steps: {
    flex: 1,
    flexDirection: 'row',
    gap: cm.stepGap,
  },
  step: {
    flex: 1,
    height: cm.stepHeight,
    borderRadius: cm.stepRadius,
    overflow: 'hidden',
  },
  fill: {
    width: '100%',
    height: '100%',
    transformOrigin: 'left',
  },
  label: {
    width: cm.stepLabelWidth,
    textAlign: 'right',
  },
});
