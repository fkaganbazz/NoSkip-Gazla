/**
 * Davet ekranına özel çizgi ikonlar (viewBox 24×24) — kaynak: InviteFriends.dc.html. Kopyala, Mesajla gönder ve
 * Paylaş ikonları ortak (`@/components/icons`). İmza ortak ikonlarla aynı (color, size, strokeWidth).
 */
import Svg, { G, Path } from 'react-native-svg';

import type { IconProps } from '@/components/icons';

/** Kullanıcı adıyla ara — büyüteç (Explore'daki aramadan biraz büyük) */
export function UserSearchIcon({ color, size, strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <G fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M17 11 A6 6 0 1 1 5 11 A6 6 0 1 1 17 11 Z" />
        <Path d="M15.5 15.5 L20.5 20.5" />
      </G>
    </Svg>
  );
}

/** Rehberden bul — kişi kartı */
export function ContactsIcon({ color, size, strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <G fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M8 3.5 H16 C17.4 3.5 18.5 4.6 18.5 6 V18 C18.5 19.4 17.4 20.5 16 20.5 H8 C6.6 20.5 5.5 19.4 5.5 18 V6 C5.5 4.6 6.6 3.5 8 3.5 Z" />
        <Path d="M14.5 10 A2.5 2.5 0 1 1 9.5 10 A2.5 2.5 0 1 1 14.5 10 Z" />
        <Path d="M8.5 17 C9 15 10.3 14 12 14 C13.7 14 15 15 15.5 17" />
      </G>
    </Svg>
  );
}
