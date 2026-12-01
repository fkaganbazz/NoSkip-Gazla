import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { ReduceMotion, SlideInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SeedlingIcon } from '@/components/icons';
import { Button } from '@/components/ui';
import WelcomeArt from '@/features/onboarding/WelcomeArt';
import { useT } from '@/i18n';
import { motion, useTheme } from '@/theme';
import { onboardingColors, onboardingMetrics as m, onboardingTypography as ot } from '@/theme/onboarding';

/** Alt sayfa, Diken yükselirken alttan gelir (giriş anı; WelcomeArt) */
const SHEET_IN = SlideInDown.springify().damping(22).stiffness(160).delay(200).reduceMotion(ReduceMotion.System);

/** Güvenli alanın üstünden sanat alanına kadar logo satırı için ayrılan yer (tasarımda 100 − 47) */
const LOGO_RESERVE = m.welcomeArtTop - m.designStatusBar;

// Karşılama — design/Main.dc.html. "Başlayalım" → PickChallenge, "Zaten hesabım var" → SignIn.
export default function WelcomeScreen() {
  const router = useRouter();
  const t = useT();
  const insets = useSafeAreaInsets();
  const { scheme } = useTheme();
  const c = onboardingColors[scheme];
  const sheetPaddingBottom = Math.max(insets.bottom, m.sheetPaddingBottom);

  return (
    <View style={[styles.screen, { backgroundColor: c.welcomeBg }]}>
      <StatusBar style="light" />
      <View style={[styles.logo, { top: insets.top + m.welcomeLogoTop }]}>
        <SeedlingIcon color={c.welcomeLogo} size={m.welcomeLogoIconSize} strokeWidth={m.welcomeLogoIconStroke} />
        <Text accessibilityRole="header" style={[ot.welcomeLogo, { color: c.welcomeLogo }]}>
          {t.common.appName}
        </Text>
      </View>

      <WelcomeArt reservedTop={insets.top + LOGO_RESERVE} />

      <Animated.View
        entering={SHEET_IN}
        style={[
          styles.sheet,
          {
            backgroundColor: c.sheetBg,
            paddingBottom: sheetPaddingBottom,
            minHeight: m.sheetHeight - m.sheetPaddingBottom + sheetPaddingBottom,
          },
        ]}>
        <Animated.Text
          entering={motion.enterUp(4)}
          accessibilityRole="header"
          style={[ot.welcomeTitle, { color: c.sheetTitle }]}>
          {t.onboarding.welcome.title}
        </Animated.Text>
        <Animated.Text entering={motion.enterUp(5)} style={[ot.lead, { color: c.sheetBody }]}>
          {t.onboarding.welcome.lead}
        </Animated.Text>
        <Animated.View entering={motion.enterUp(6)} style={styles.buttons}>
          <Button title={t.onboarding.welcome.start} onPress={() => router.push('/(onboarding)/pick-challenge')} />
          <Button
            title={t.onboarding.welcome.haveAccount}
            variant="text"
            onPress={() => router.push('/(onboarding)/sign-in')}
          />
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    overflow: 'hidden',
  },
  logo: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: m.welcomeLogoGap,
  },
  sheet: {
    paddingTop: m.sheetPaddingTop,
    paddingHorizontal: m.sheetPaddingX,
    borderTopLeftRadius: m.sheetRadius,
    borderTopRightRadius: m.sheetRadius,
    gap: m.sheetGap,
  },
  buttons: {
    marginTop: 'auto',
    gap: m.sheetButtonsGap,
  },
});
