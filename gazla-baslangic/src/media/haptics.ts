/**
 * Dokunsal geri bildirim (expo-haptics). Web'de hiçbir şey yapmaz; cihaz desteklemiyorsa ya da
 * titreşim kapalıysa sessizce geçer (kutlama anı titreşimsiz de tamamdır).
 */
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

/** Hafif "başarılı" titreşimi — Tamamlama anı açılırken */
export function successHaptic(): void {
  if (Platform.OS === 'web') return;
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
}

/** Seçim değişti — anahtar, sekme, segment, seçenek, sayı adımı */
export function selectionHaptic(): void {
  if (Platform.OS === 'web') return;
  Haptics.selectionAsync().catch(() => {});
}

/** Orta vuruş — önemli onay (dürt gönder, challenge başlat) */
export function mediumHaptic(): void {
  if (Platform.OS === 'web') return;
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
}

/** Uyarı — işlem başarısız */
export function errorHaptic(): void {
  if (Platform.OS === 'web') return;
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
}

/** Hafif dokunuş — birincil buton, görev işaretleme, seri kartında gün dolarken */
export function lightHaptic(): void {
  if (Platform.OS === 'web') return;
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
}

/** Güçlü vuruş — alev tutuşurken, kilometre taşında */
export function heavyHaptic(): void {
  if (Platform.OS === 'web') return;
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {});
}
