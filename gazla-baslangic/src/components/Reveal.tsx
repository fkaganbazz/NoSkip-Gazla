/**
 * Ekranın tek düzenli giriş anı: içerik ilk kez çizildiğinde bölümler sırayla aşağıdan belirir (`index` sırası,
 * 55 ms arayla, en çok 6 adım). Sonradan eklenen satırlar da aynı girişi yapar; `reflow` verilirse listede kalanlar
 * yeni yerlerine kayar. "Hareketi azalt"ta yalnızca belirir. Her bölüme değil, ekranın ana bloklarına koy.
 */
import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';

import { motion } from '@/theme';

type Props = {
  index?: number;
  /** Listede ekleme/çıkarma sonrası yer değiştirmeyi canlandır (satır sarmalayıcılarında) */
  reflow?: boolean;
  /** Kaldırılınca kısa çıkış */
  exit?: boolean;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

export function Reveal({ index = 0, reflow, exit, style, children }: Props) {
  return (
    <Animated.View
      entering={motion.enterUp(index)}
      exiting={exit ? motion.exitUp : undefined}
      layout={reflow ? motion.reflow : undefined}
      style={style}>
      {children}
    </Animated.View>
  );
}
