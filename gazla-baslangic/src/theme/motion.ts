/**
 * Hareket token'ları — bütün animasyonlar buradan (docs/HAREKET.md). Yaylar zıplamaz (aşma yok), hepsi işletim
 * sisteminin "hareketi azalt" ayarına uyar (`ReduceMotion.System`).
 * - Yay: kullanıcının dokunduğu, ittiği şeyler (basma, anahtar, sekme hapı, alt sayfa).
 * - Zamanlama: renk, saydamlık, ilerleme çubuğu gibi süsler.
 * - Giriş/çıkış: `entering`/`exiting` hazırları; çıkış girişten kısa ve sessiz.
 */
import { Platform } from 'react-native';
import { Easing, FadeIn, FadeInDown, FadeOut, FadeOutUp, LinearTransition, ReduceMotion, ZoomIn, ZoomOut } from 'react-native-reanimated';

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

/**
 * Bölüm/satır girişi: aşağıdan 12 px, saydamlıkla (sırası `index`). Aynı sıra için hep aynı nesne döner: her çizimde
 * yeni nesne verilirse (özellikle web'de) giriş yeniden tetiklenip öğenin "hayaleti" çizilir.
 */
const enterUpCache = new Map<number, ReturnType<typeof FadeInDown.duration>>();
export const enterUp = (index = 0) => {
  const step = Math.min(index, STAGGER_MAX);
  let anim = enterUpCache.get(step);
  if (!anim) {
    anim = FadeInDown.duration(320)
      .delay(step * STAGGER_MS)
      .easing(Easing.out(Easing.cubic))
      .withInitialValues({ transform: [{ translateY: 12 }] })
      .reduceMotion(ReduceMotion.System);
    enterUpCache.set(step, anim);
  }
  return anim;
};

/** Yerinde beliriş (rozet, sayı, küçük öğe); sıra başına sabit nesne */
const enterFadeCache = new Map<number, ReturnType<typeof FadeIn.duration>>();
export const enterFade = (index = 0) => {
  const step = Math.min(index, STAGGER_MAX);
  let anim = enterFadeCache.get(step);
  if (!anim) {
    anim = FadeIn.duration(260).delay(step * STAGGER_MS).reduceMotion(ReduceMotion.System);
    enterFadeCache.set(step, anim);
  }
  return anim;
};

/** Çıkış: kısa ve yukarı 12 px */
export const exitUp = FadeOutUp.duration(150)
  .withInitialValues({ transform: [{ translateY: 0 }] })
  .reduceMotion(ReduceMotion.System);
export const exitFade = FadeOut.duration(150).reduceMotion(ReduceMotion.System);

/**
 * Listede ekleme/çıkarma sonrası kalanların yerine kayması. Web'de kapalı: react-native-web'de yer değiştirme
 * animasyonu kardeşleri üst üste bindiriyor (geçişte düzen bozuluyor); telefonda çalışır.
 */
export const reflow =
  Platform.OS === 'web'
    ? undefined
    : LinearTransition.springify().damping(24).stiffness(170).reduceMotion(ReduceMotion.System);

/** Seçim rozeti (tik) belirişi: küçükten yayla, aşmasız; çıkışı kısa */
export const badgeIn = ZoomIn.springify().damping(20).stiffness(320).reduceMotion(ReduceMotion.System);
export const badgeOut = ZoomOut.duration(120).reduceMotion(ReduceMotion.System);

/**
 * Yalnızca telefonda giriş animasyonu (web önizlemesinde yeniden çizilen öğede Reanimated kopya bırakıyor; bkz. Reveal).
 * Bir kez çizilen ekranlarda (karşılama) gerek yok; seçimle yeniden çizilenlerde kullan.
 */
export const nativeOnly = <T,>(anim: T): T | undefined => (Platform.OS === 'web' ? undefined : anim);
