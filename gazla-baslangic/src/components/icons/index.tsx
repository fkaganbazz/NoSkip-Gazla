/**
 * Çizgi ikonlar (viewBox 24×24). İlk kaynak: TabBar.dc.html, Create.dc.html, Today.dc.html ve ekranlarda tekrar eden
 * ikonlar (her birinin yorumunda kaynak dosya). 2026-12'de tek çizgi diline getirildi (docs/IKONLAR.md): yuvarlak uç
 * ve köşe, dikdörtgenlerde köşe 2–2.5, 3–21 canlı alan; challenge ikonları yeniden çizildi ve çoğaltıldı.
 * Boyut ve çizgi kalınlığı çağıran yerden, tema token'larından gelir.
 */
import type { ReactNode } from 'react';
import type { ColorValue } from 'react-native';
import Svg, { Circle, Ellipse, G, Path } from 'react-native-svg';

import { dikenColors } from '@/theme';

export type IconProps = {
  color: ColorValue;
  size: number;
  strokeWidth: number;
};

const VIEW_BOX = '0 0 24 24';

function LineIcon({
  color,
  size,
  strokeWidth,
  rounded = true,
  children,
}: IconProps & { rounded?: boolean; children: ReactNode }) {
  return (
    <Svg width={size} height={size} viewBox={VIEW_BOX}>
      <G
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin={rounded ? 'round' : undefined}>
        {children}
      </G>
    </Svg>
  );
}

/** Bugün — ev */
export function HomeIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M3.5 10.5 L12 4 L20.5 10.5 V19 C20.5 19.6 20.1 20 19.5 20 H15 V14.5 H9 V20 H4.5 C3.9 20 3.5 19.6 3.5 19 Z" />
    </LineIcon>
  );
}

/** Keşfet — pusula */
export function CompassIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Circle cx={12} cy={12} r={9} />
      <Path d="M15.5 8.5 L13.5 13.5 L8.5 15.5 L10.5 10.5 Z" />
    </LineIcon>
  );
}

/** Arkadaşlar — iki kişi */
export function FriendsIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Circle cx={9} cy={8} r={3.5} />
      <Path d="M2.5 20 C2.5 16 5.5 13.5 9 13.5 C12.5 13.5 15.5 16 15.5 20" />
      <Path d="M16 4.6 C17.9 5 19.1 6.6 19.1 8.4 C19.1 10.2 17.9 11.7 16 12.1" />
      <Path d="M17.8 14.1 C20 14.8 21.5 17 21.5 20" />
    </LineIcon>
  );
}

/** Bahçem — filiz */
export function SproutIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M12 21 V11" />
      <Path d="M12 11 C12 7 9.5 4.5 5 4.5 C5 8.5 7.5 11 12 11 Z" />
      <Path d="M12 13.5 C12 10 14.5 7.5 19 7.5 C19 11 16.5 13.5 12 13.5 Z" />
    </LineIcon>
  );
}

/** Yeni challenge — artı (tasarımda stroke-linejoin yok) */
export function PlusIcon(props: IconProps) {
  return (
    <LineIcon {...props} rounded={false}>
      <Path d="M12 5 V19 M5 12 H19" />
    </LineIcon>
  );
}

/** Kapat — çarpı (tasarımda stroke-linejoin yok) */
export function CloseIcon(props: IconProps) {
  return (
    <LineIcon {...props} rounded={false}>
      <Path d="M6 6 L18 18 M18 6 L6 18" />
    </LineIcon>
  );
}

/** Seçili olmayan / tamamlanan işaret — tik */
export function CheckIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M5 12.5 L10 17.5 L19 7" />
    </LineIcon>
  );
}

/** Ekle — küçük artı (sayı girişi, davet; tasarımda stroke-linejoin yok) */
export function AddIcon(props: IconProps) {
  return (
    <LineIcon {...props} rounded={false}>
      <Path d="M12 5.5 V18.5 M5.5 12 H18.5" />
    </LineIcon>
  );
}

/** Fotoğraf kanıtı — kamera */
export function CameraIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M4 8.5 C4 7.7 4.7 7 5.5 7 H7.5 L9 4.8 C9.2 4.5 9.5 4.3 9.9 4.3 H14.1 C14.5 4.3 14.8 4.5 15 4.8 L16.5 7 H18.5 C19.3 7 20 7.7 20 8.5 V17.5 C20 18.9 18.9 20 17.5 20 H6.5 C5.1 20 4 18.9 4 17.5 Z" />
      <Circle cx={12} cy={13.2} r={3.5} />
    </LineIcon>
  );
}

/** Aktivite — zil */
export function BellIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M6 16.5 V11 C6 7.7 8.7 5 12 5 C15.3 5 18 7.7 18 11 V16.5 L19.5 18 H4.5 Z" />
      <Path d="M10 20.5 C10.4 21.3 11.1 21.7 12 21.7 C12.9 21.7 13.6 21.3 14 20.5" />
    </LineIcon>
  );
}

/** Seri — alev (kutlama kartındaki renkli alevin çizgi hali: src/components/Flame) */
export function StreakIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M12 2.4 C13.8 6.6 18.6 9 18.6 15 C18.6 19.2 15.6 22.2 12 22.2 C8.4 22.2 5.4 19.2 5.4 15 C5.4 11.4 7.8 9.6 9 6.6 C9.6 9 10.8 10.2 12 10.2 C12 7.2 11.4 4.8 12 2.4 Z" />
    </LineIcon>
  );
}

/** Fide — karşılama ekranındaki logo (eski seri simgesi; SproutIcon'dan biraz yüksek yapraklı) */
export function SeedlingIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M12 21 V10" />
      <Path d="M12 10 C12 6 9.5 3.5 5 3.5 C5 7.5 7.5 10 12 10 Z" />
      <Path d="M12 13 C12 9.5 14.5 7 19 7 C19 10.5 16.5 13 12 13 Z" />
    </LineIcon>
  );
}

/** Su damlası — dolu/boş zemin ayrı verilir */
export function DropIcon({ color, size, strokeWidth, fill }: IconProps & { fill: ColorValue }) {
  return (
    <Svg width={size} height={size} viewBox={VIEW_BOX}>
      <Path
        d="M12 2.8 C15.6 7.4 18 10.7 18 14.3 C18 17.8 15.3 20.6 12 20.6 C8.7 20.6 6 17.8 6 14.3 C6 10.7 8.4 7.4 12 2.8 Z"
        fill={fill}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

// Ortak gezinme ve form ikonları

/** Geri — sola ok (Settings.dc.html) */
export function BackIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M15 5 L8 12 L15 19" />
    </LineIcon>
  );
}

/** Satır sonu — sağa ok (Create.dc.html) */
export function ChevronRightIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M9 5 L16 12 L9 19" />
    </LineIcon>
  );
}

/** Ara — büyüteç (Explore.dc.html; tasarımda stroke-linejoin yok) */
export function SearchIcon(props: IconProps) {
  return (
    <LineIcon {...props} rounded={false}>
      <Circle cx={11} cy={11} r={6.5} />
      <Path d="M16 16 L20.5 20.5" />
    </LineIcon>
  );
}

/** Saat — hatırlatma (Create.dc.html) */
export function ClockIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Circle cx={12} cy={12} r={8.5} />
      <Path d="M12 7.5 V12 L15 14" />
    </LineIcon>
  );
}

/** Kilit — görünürlük (Create.dc.html) */
export function LockIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M7.5 11 H16.5 C17.6 11 18.5 11.9 18.5 13 V18.5 C18.5 19.6 17.6 20.5 16.5 20.5 H7.5 C6.4 20.5 5.5 19.6 5.5 18.5 V13 C5.5 11.9 6.4 11 7.5 11 Z" />
      <Path d="M8.5 11 V8 C8.5 6 10 4.5 12 4.5 C14 4.5 15.5 6 15.5 8 V11 M12 14.5 V16.8" />
    </LineIcon>
  );
}

/** Açılır seçim — aşağı ok (Profile.dc.html yıl seçici: 20, çizgi 2.4) */
export function ChevronDownIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M6 9 L12 15 L18 9" />
    </LineIcon>
  );
}

/** Azalt — eksi (NumberEntry.dc.html: 26, çizgi 3; tasarımda stroke-linejoin yok) */
export function MinusIcon(props: IconProps) {
  return (
    <LineIcon {...props} rounded={false}>
      <Path d="M5.5 12 H18.5" />
    </LineIcon>
  );
}

/** Başlangıç günü — takvim. Tasarımda karşılığı yok (Create'teki tasarım dışı satır); kilit/saat çizgi dilinde. */
export function CalendarIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M7 5.5 H17 C18.4 5.5 19.5 6.6 19.5 8 V17.5 C19.5 18.9 18.4 20 17 20 H7 C5.6 20 4.5 18.9 4.5 17.5 V8 C4.5 6.6 5.6 5.5 7 5.5 Z" />
      <Path d="M4.5 10 H19.5 M8.5 3.5 V7 M15.5 3.5 V7" />
    </LineIcon>
  );
}

// Paylaşım ve iletişim ikonları

/** Paylaş — kutudan çıkan ok (ChallengePreview.dc.html, Finished.dc.html, InviteFriends.dc.html) */
export function ShareIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M12 3.5 V15" />
      <Path d="M7.5 8 L12 3.5 L16.5 8" />
      <Path d="M5 12 V19.5 H19 V12" />
    </LineIcon>
  );
}

/** Gönder — kağıt uçak (Poke.dc.html, PhotoProof.dc.html: 20, çizgi 2.6) */
export function SendIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M4 12 L20 4 L14 20 L11 13 Z" />
    </LineIcon>
  );
}

/** Kopyala — üst üste iki kare (InviteFriends.dc.html: 16, çizgi 2.4) */
export function CopyIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M11 9 H18 C19.1 9 20 9.9 20 11 V18 C20 19.1 19.1 20 18 20 H11 C9.9 20 9 19.1 9 18 V11 C9 9.9 9.9 9 11 9 Z" />
      <Path d="M5 15 C4.4 15 4 14.6 4 14 V6 C4 4.9 4.9 4 6 4 H14 C14.6 4 15 4.4 15 5" />
    </LineIcon>
  );
}

/** Mesaj — konuşma balonu (InviteFriends.dc.html "Mesajla"; Activity.dc.html dürtme rozeti) */
export function MessageIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M5.5 4.5 H18.5 C19.9 4.5 21 5.6 21 7 V14 C21 15.4 19.9 16.5 18.5 16.5 H11.5 L7 20 V16.5 H5.5 C4.1 16.5 3 15.4 3 14 V7 C3 5.6 4.1 4.5 5.5 4.5 Z" />
    </LineIcon>
  );
}

/** E-posta — zarf (SignIn.dc.html: 20, çizgi 2.2) */
export function MailIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M5.5 5.5 H18.5 C19.6 5.5 20.5 6.4 20.5 7.5 V16.5 C20.5 17.6 19.6 18.5 18.5 18.5 H5.5 C4.4 18.5 3.5 17.6 3.5 16.5 V7.5 C3.5 6.4 4.4 5.5 5.5 5.5 Z" />
      <Path d="M4.5 7 L12 12.5 L19.5 7" />
    </LineIcon>
  );
}

/** Dürt — işaret parmağı kalkık el (Detail: 20, çizgi 2.6; FriendProfile: 22, çizgi 2.2) */
export function HandIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M9 13.5 V5 C9 4.2 9.7 3.5 10.5 3.5 C11.3 3.5 12 4.2 12 5 V11 M12 10 C12 9.2 12.7 8.5 13.5 8.5 C14.3 8.5 15 9.2 15 10 V11.5 M15 10.8 C15 10 15.7 9.3 16.5 9.3 C17.3 9.3 18 10 18 10.8 V14.5 C18 18 15.6 20.5 12.4 20.5 H11.8 C9.9 20.5 8.3 19.6 7.3 18 L5.1 14.6 C4.6 13.8 4.9 12.8 5.7 12.3 C6.5 11.9 7.5 12.1 8 12.9 L9 14.4" />
    </LineIcon>
  );
}

/** Yıldız (ChallengePreview.dc.html, Activity.dc.html bitirme rozeti, Garden.dc.html) */
export function StarIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M12 3 L14.6 8.6 L20.5 9.3 L16.1 13.4 L17.3 19.3 L12 16.3 L6.7 19.3 L7.9 13.4 L3.5 9.3 L9.4 8.6 Z" />
    </LineIcon>
  );
}

/** Çevrimdışı — üstü çizili wifi (Components.dc.html bilgi tostu: 20, çizgi 2.2) */
export function WifiOffIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M2.5 9 C8 3.8 16 3.8 21.5 9" />
      <Path d="M6 12.5 C9.5 9.5 14.5 9.5 18 12.5" />
      <Path d="M9.5 16 C11 14.8 13 14.8 14.5 16" />
      <Path d="M3 3 L21 21" />
    </LineIcon>
  );
}

// Dolu ikonlar (çizgisiz; strokeWidth verilse de kullanılmaz, imza diğerleriyle uyumlu kalsın diye isteğe bağlı)

type FilledIconProps = Omit<IconProps, 'strokeWidth'> & { strokeWidth?: number };

/** Seçenekler — üç nokta (Detail.dc.html, FriendProfile.dc.html: 20) */
export function DotsIcon({ color, size }: FilledIconProps) {
  return (
    <Svg width={size} height={size} viewBox={VIEW_BOX}>
      <G fill={color}>
        <Circle cx={5} cy={12} r={2} />
        <Circle cx={12} cy={12} r={2} />
        <Circle cx={19} cy={12} r={2} />
      </G>
    </Svg>
  );
}

/** Kenarsız dolu damla — kurtarılan gün, "Diken'i sula" (Detail.dc.html, ChallengePreview.dc.html, StreakLost.dc.html) */
export function SolidDropIcon({ color, size }: FilledIconProps) {
  return (
    <Svg width={size} height={size} viewBox={VIEW_BOX}>
      <Path
        d="M12 3 C15.4 7.4 17.6 10.6 17.6 14 C17.6 17.3 15.1 20 12 20 C8.9 20 6.4 17.3 6.4 14 C6.4 10.6 8.6 7.4 12 3 Z"
        fill={color}
      />
    </Svg>
  );
}

/**
 * Diken'in yüzü — uygulama ikonunun küçük hali (viewBox 100×100; NotifPermission.dc.html, ShareCard.dc.html,
 * InviteLanding.dc.html, Activity.dc.html). Gövde kutunun altına taşar; zemin rengi ve köşe çağıran yerin
 * kapsayıcısından (`overflow: hidden`). Renkler maskot paletinden, iki modda aynı.
 */
export function DikenFaceIcon({ size }: { size: number }) {
  const ink = dikenColors.outline;
  const white = dikenColors.eyeWhite;
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Path d="M16 110 V58 C16 36 31 20 50 20 C69 20 84 36 84 58 V110 Z" fill={dikenColors.body} />
      <Path d="M58 21.5 C73 25 84 40 84 58 V110 H72 V60 C72 44 67 30 58 21.5 Z" fill={dikenColors.bodyShade} />
      <Path
        d="M50 20.5 L44 10 M50 20 L50 7 M50 20.5 L56 10"
        fill="none"
        stroke={dikenColors.body}
        strokeWidth={4.5}
        strokeLinecap="round"
      />
      <Ellipse cx={38} cy={61} rx={8.5} ry={10} fill={white} stroke={ink} strokeWidth={3} />
      <Circle cx={41} cy={64} r={4.5} fill={ink} />
      <Path d="M27.5 61 A10.5 12 0 0 1 48.5 61 Z" fill={dikenColors.body} />
      <Path d="M29 61 H47" fill="none" stroke={ink} strokeWidth={3.5} strokeLinecap="round" />
      <Ellipse cx={62} cy={60} rx={9} ry={10.5} fill={white} stroke={ink} strokeWidth={3} />
      <Circle cx={65} cy={62} r={4.8} fill={ink} />
      <Circle cx={66.7} cy={60} r={1.6} fill={white} />
      <Path
        d="M29 49.5 L46 52 M54 45 Q62 36 71 42 M41 79 Q52 82 61 73"
        fill="none"
        stroke={ink}
        strokeWidth={4}
        strokeLinecap="round"
      />
    </Svg>
  );
}

// Challenge ikonları (görev kartındaki karo). 2026-12 yeniden çizim: 24 ızgara, 3–21 canlı alan, yuvarlak uç ve
// köşe (dikdörtgenlerde 2.5), karoda 2 çizgiyle aynı görsel ağırlık. Kurallar docs/IKONLAR.md.

/** Özel challenge (şablonsuz, eşleşen ikon yok) — daire içinde tik */
export function GoalIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Circle cx={12} cy={12} r={8.5} />
      <Path d="M8.5 12.2 L10.9 14.6 L15.5 9.8" />
    </LineIcon>
  );
}

/** Telefonsuz — üstü çizili telefon */
export function PhoneOffIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M9.5 3 H14.5 C15.9 3 17 4.1 17 5.5 V18.5 C17 19.9 15.9 21 14.5 21 H9.5 C8.1 21 7 19.9 7 18.5 V5.5 C7 4.1 8.1 3 9.5 3 Z" />
      <Path d="M11 17.5 H13" />
      <Path d="M4 4 L20 20" />
    </LineIcon>
  );
}

/** Okuma — açık kitap */
export function BookIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M12 6.8 C10.2 5.3 7.4 4.8 3.5 5.3 V18.3 C7.4 17.8 10.2 18.3 12 19.8 C13.8 18.3 16.6 17.8 20.5 18.3 V5.3 C16.6 4.8 13.8 5.3 12 6.8 Z" />
      <Path d="M12 6.8 V19.8" />
    </LineIcon>
  );
}

/** Süre — kronometre (plank, saniyeli hedefler) */
export function TimerIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Circle cx={12} cy={13.5} r={7.5} />
      <Path d="M12 13.5 V10 M10 2.8 H14 M12 2.8 V6 M18 6.8 L19.4 5.4" />
    </LineIcon>
  );
}

/** Kahvesiz — buharı tüten kupa */
export function CoffeeIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M4.5 9.5 H16 V14.5 C16 17.5 13.8 20 10.8 20 H9.7 C6.7 20 4.5 17.5 4.5 14.5 Z" />
      <Path d="M16 11 H17.5 C18.9 11 20 12.1 20 13.5 C20 14.9 18.9 16 17.5 16 H16" />
      <Path d="M8.2 3.2 C7.4 4.2 9 5.3 8.2 6.5 M12.2 3.2 C11.4 4.2 13 5.3 12.2 6.5" />
    </LineIcon>
  );
}

/** İltifat — kalpli konuşma balonu */
export function ChatHeartIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M5.5 4 H18.5 C19.9 4 21 5.1 21 6.5 V14 C21 15.4 19.9 16.5 18.5 16.5 H11.5 L7 20 V16.5 H5.5 C4.1 16.5 3 15.4 3 14 V6.5 C3 5.1 4.1 4 5.5 4 Z" />
      <Path d="M12 13.4 C9.6 11.9 8.6 10.7 8.6 9.4 C8.6 8.3 9.4 7.5 10.4 7.5 C11.1 7.5 11.6 7.9 12 8.5 C12.4 7.9 12.9 7.5 13.6 7.5 C14.6 7.5 15.4 8.3 15.4 9.4 C15.4 10.7 14.4 11.9 12 13.4 Z" />
    </LineIcon>
  );
}

/** Harcamasız — cüzdan */
export function WalletIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M6 7 H18 C19.4 7 20.5 8.1 20.5 9.5 V17.5 C20.5 18.9 19.4 20 18 20 H6 C4.6 20 3.5 18.9 3.5 17.5 V9.5 C3.5 8.1 4.6 7 6 7 Z" />
      <Path d="M20.5 11 H16.8 C15.8 11 15 11.8 15 12.8 V13.2 C15 14.2 15.8 15 16.8 15 H20.5" />
      <Path d="M5.5 7 L14.6 4.2 C15.6 3.9 16.5 4.6 16.5 5.6 V7" />
    </LineIcon>
  );
}

/** Ters el — diş fırçası (çapraz) */
export function ToothbrushIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M11.2 10.2 L17.2 4.2 A1.8 1.8 0 0 1 19.8 6.8 L13.8 12.8 A1.8 1.8 0 0 1 11.2 10.2 Z" />
      <Path d="M11.8 12.2 L4.5 19.5" />
      <Path d="M12.4 9 L10.6 7.2 M14.2 7.2 L12.4 5.4 M16 5.4 L14.2 3.6" />
    </LineIcon>
  );
}

/** Şekersiz — lolipop */
export function CandyIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Circle cx={12} cy={9} r={6} />
      <Path d="M15 9 C15 10.7 13.7 12 12 12 C10.6 12 9.5 10.9 9.5 9.5 C9.5 8.4 10.4 7.5 11.5 7.5" />
      <Path d="M12 15 V21" />
    </LineIcon>
  );
}

/** Su içmek — bardak */
export function WaterIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M6 3.5 H18 L16.4 18.8 C16.3 19.8 15.4 20.5 14.4 20.5 H9.6 C8.6 20.5 7.7 19.8 7.6 18.8 Z" />
      <Path d="M6.8 10 C8.6 9 10.4 11 12 10 C13.6 9 15.4 11 17.2 10" />
    </LineIcon>
  );
}

/** Yürüyüş, adım — spor ayakkabı */
export function WalkIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M3.5 17 V9.5 C3.5 8.7 4.2 8 5 8 H6.8 L8.3 10.2 C10.2 12.8 12.8 14 15.6 14.3 L18.2 14.6 C19.8 14.8 21 16.1 21 17.7 C21 18.4 20.4 19 19.7 19 H5.5 C4.4 19 3.5 18.1 3.5 17 Z" />
      <Path d="M3.5 16.5 H21 M10.4 12.6 L11.6 11.2 M13 13.8 L14.1 12.4" />
    </LineIcon>
  );
}

/** Spor, egzersiz — dambıl */
export function DumbbellIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M7 7 C7.8 7 8.5 7.7 8.5 8.5 V15.5 C8.5 16.3 7.8 17 7 17 C6.2 17 5.5 16.3 5.5 15.5 V8.5 C5.5 7.7 6.2 7 7 7 Z" />
      <Path d="M17 7 C17.8 7 18.5 7.7 18.5 8.5 V15.5 C18.5 16.3 17.8 17 17 17 C16.2 17 15.5 16.3 15.5 15.5 V8.5 C15.5 7.7 16.2 7 17 7 Z" />
      <Path d="M8.5 12 H15.5 M3 10 V14 M21 10 V14" />
    </LineIcon>
  );
}

/** Uyku — hilal ve yıldız */
export function SleepIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M19.5 14.8 C18.5 15.3 17.3 15.5 16.1 15.5 C11.7 15.5 8.2 12 8.2 7.6 C8.2 6.4 8.5 5.2 9 4.2 C5.8 5.5 3.5 8.6 3.5 12.3 C3.5 17 7.3 20.8 12 20.8 C15.6 20.8 18.6 18.4 19.5 14.8 Z" />
      <Path d="M16.5 3.5 V7.5 M14.5 5.5 H18.5" />
    </LineIcon>
  );
}

/** Meditasyon, nefes — lotus */
export function MeditateIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M12 4.5 C14.6 7 14.6 12.5 12 15.5 C9.4 12.5 9.4 7 12 4.5 Z" />
      <Path d="M12 15.5 C8.6 16 5 14.4 3.5 10.6 C6.2 9.9 8.8 10.6 10.2 12.2 M12 15.5 C15.4 16 19 14.4 20.5 10.6 C17.8 9.9 15.2 10.6 13.8 12.2" />
      <Path d="M5.5 19 H18.5" />
    </LineIcon>
  );
}

/** Günlük yazmak — kalem */
export function JournalIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M15.2 4.3 C16 3.5 17.2 3.5 18 4.3 L19.7 6 C20.5 6.8 20.5 8 19.7 8.8 L9 19.5 H4.5 V15 Z" />
      <Path d="M13.2 6.3 L17.7 10.8 M13 20 H19.5" />
    </LineIcon>
  );
}

/** Sağlıklı beslenme — elma */
export function AppleIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M12 8.2 C10.3 7 8 7 6.5 8.2 C4.6 9.7 4.5 13 5.7 15.8 C6.7 18.3 8.5 20.3 10.2 20.3 C11 20.3 11.3 19.9 12 19.9 C12.7 19.9 13 20.3 13.8 20.3 C15.5 20.3 17.3 18.3 18.3 15.8 C19.5 13 19.4 9.7 17.5 8.2 C16 7 13.7 7 12 8.2 Z" />
      <Path d="M12 8.2 C12 6 12.6 4.6 14.2 3.6 M12.4 5.6 C10.6 5.6 9.4 4.6 9 3" />
    </LineIcon>
  );
}

/** Erken kalkmak — doğan güneş */
export function SunriseIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <Path d="M7 16.5 C7 13.7 9.2 11.5 12 11.5 C14.8 11.5 17 13.7 17 16.5" />
      <Path d="M3 16.5 H21 M7.5 20 H16.5" />
      <Path d="M12 4 V7.5 M5.6 8.6 L7.4 10.4 M18.4 8.6 L16.6 10.4" />
    </LineIcon>
  );
}

export const challengeIcons = {
  check: GoalIcon,
  phoneOff: PhoneOffIcon,
  book: BookIcon,
  timer: TimerIcon,
  coffee: CoffeeIcon,
  chatHeart: ChatHeartIcon,
  wallet: WalletIcon,
  toothbrush: ToothbrushIcon,
  candy: CandyIcon,
  water: WaterIcon,
  walk: WalkIcon,
  dumbbell: DumbbellIcon,
  sleep: SleepIcon,
  meditate: MeditateIcon,
  journal: JournalIcon,
  apple: AppleIcon,
  sunrise: SunriseIcon,
} as const satisfies Record<import('@/data/types').ChallengeIconKey, (props: IconProps) => ReactNode>;

export type ChallengeIcon = keyof typeof challengeIcons;

