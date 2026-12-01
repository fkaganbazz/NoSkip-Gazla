/**
 * Hareket token'ları — bütün animasyonlar buradan (docs/HAREKET.md). Yaylar zıplamaz (aşma yok), hepsi işletim
 * sisteminin "hareketi azalt" ayarına uyar (`ReduceMotion.System`).
 * - Yay: kullanıcının dokunduğu, ittiği şeyler (basma, anahtar, sekme hapı, alt sayfa).
 * - Zamanlama: renk, saydamlık, ilerleme çubuğu gibi süsler.
 * - Giriş/çıkış: `entering`/`exiting` hazırları; çıkış girişten kısa ve sessiz.
 */
import { Easing, FadeIn, FadeInDown, FadeOut, FadeOutUp, LinearTransition, ReduceMotion } from 'react-native-reanimated';

/** Çabuk arayüz yayı (basma, anahtar, seçim) — aşmasız */
export const SPRING = { damping: 22, stiffness: 260, mass: 1, reduceMotion: ReduceMotion.System } as const;
/** Yumuşak yay (kayan hap, kartlar, yer değiştirme) */
export const SPRING_SOFT = { damping: 24, stiffness: 170, mass: 1, reduceMotion: ReduceMotion.System } as const;

export const TIMING = { duration: 250, easing: Easing.out(Easing.cubic), reduceMotion: ReduceMotion.System } as const;
export const TIMING_FAST = { duration: 150, easing: Easing.in(Easing.cubic), reduceMotion: ReduceMotion.System } as const;
/** İlerleme çubuğu dolumu (gerçek ilerlemeye karşılık; yaysız) */
export const TIMING_PROGRESS = { duration: 520, easing: Easing.out(Easing.cubic), reduceMotion: ReduceMotion.System } as const;

/** Basınca küçülme (hiçbir zaman 0.95'ten az) */
export const PRESS_SCALE = 0.96;
/** Basma yayı ölçeği için süre (ms; basılı tutunca hemen tepki) */
export const PRESS_IN_MS = 90;

/** Ekran girişi: bölüm başına gecikme ve üst sınır (uzun listede yavaşlamasın) */
export const STAGGER_MS = 55;
export const STAGGER_MAX = 6;

/** Bölüm/satır girişi: aşağıdan 12 px, saydamlıkla (sırası `index`) */
export const enterUp = (index = 0) =>
  FadeInDown.duration(320)
    .delay(Math.min(index, STAGGER_MAX) * STAGGER_MS)
    .easing(Easing.out(Easing.cubic))
    .withInitialValues({ transform: [{ translateY: 12 }] })
    .reduceMotion(ReduceMotion.System);

/** Yerinde beliriş (rozet, sayı, küçük öğe) */
export const enterFade = (index = 0) =>
  FadeIn.duration(260)
    .delay(Math.min(index, STAGGER_MAX) * STAGGER_MS)
    .reduceMotion(ReduceMotion.System);

/** Çıkış: kısa ve yukarı 12 px */
export const exitUp = FadeOutUp.duration(150)
  .withInitialValues({ transform: [{ translateY: 0 }] })
  .reduceMotion(ReduceMotion.System);
export const exitFade = FadeOut.duration(150).reduceMotion(ReduceMotion.System);

/** Listede ekleme/çıkarma sonrası kalanların yerine kayması */
export const reflow = LinearTransition.springify().damping(24).stiffness(170).reduceMotion(ReduceMotion.System);
