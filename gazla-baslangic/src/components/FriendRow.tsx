/**
 * Arkadaş satırı ve şerit öğesi — Friends.dc.html (liste kartı, 62 px satır, Dürt / Gaz ver / Kabul et + sil),
 * Components.dc.html ("Arkadaş satırı"), Today.dc.html ve TodayDark.dc.html (yatay arkadaş şeridi).
 */
import type { ComponentType, ReactNode } from 'react';
import { ActivityIndicator, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { PressableScale } from '@/components/PressableScale';
import { AddAvatar, Avatar } from '@/components/Avatar';
import { flatShadowStyle } from '@/components/FlatShadow';
import { CloseIcon, type IconProps } from '@/components/icons';
import type { AvatarTintKey } from '@/data/types';
import { useT } from '@/i18n';
import { borderWidth, cardColors, cardMetrics as m, cardTypography, componentColors, componentMetrics, layout, useTheme, surfaceStyle } from '@/theme';

/** Satırda gösterilen kişi (PersonLite, FriendToday, FriendRequest.person … hepsi uyar) */
export type FriendRowPerson = {
  displayName: string;
  avatarTint: AvatarTintKey;
  avatarUrl?: string | null;
};

// Satır butonu ---------------------------------------------------------------------------------------

export type FriendRowButtonVariant = 'action' | 'muted' | 'hype' | 'poke' | 'ink';

type FriendRowButtonProps = {
  /** Metin; boşsa yalnızca ikon (kare buton, ör. isteği sil) */
  title: string;
  onPress?: () => void;
  /** action: Kabul et / Ekle · muted: sil, Gönderildi · hype: Gaz ver · poke: Dürt · ink: Paylaş, Karşılık ver, Kopyala */
  variant: FriendRowButtonVariant;
  /** md 36 (Friends, Activity) · lg 40, 0 14, köşe 14 (Friends davet kartı "Paylaş") */
  size?: 'md' | 'lg';
  /** Geniş ve köşeli: 0 14 iç boşluk, köşe 12, hap değil (Activity butonları, InviteFriends "Kopyala") */
  wide?: boolean;
  loading?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
  /** Metnin solunda ikon (16 / 2.4, aralık 6 — "Kopyala"); metin yoksa ortada (16 / 3) */
  icon?: ComponentType<IconProps>;
  style?: StyleProp<ViewStyle>;
};

/** 36 px satır butonu (lg 40); dokunma alanı 44'e tamamlanır */
export function FriendRowButton({
  title,
  onPress,
  variant,
  size = 'md',
  wide = false,
  loading,
  disabled,
  accessibilityLabel,
  icon: Icon,
  style,
}: FriendRowButtonProps) {
  const { colors, scheme } = useTheme();
  const c = cardColors[scheme];
  const ink = componentColors[scheme];
  const look = {
    action: { bg: colors.action, fg: colors.onAction, radius: m.rowButtonRadius, paddingX: m.rowButtonPaddingX, shadow: undefined },
    muted: { bg: colors.surfaceMuted, fg: colors.textBody, radius: m.rowButtonRadius, paddingX: m.rowButtonPaddingX, shadow: undefined },
    hype: { bg: c.hypeBg, fg: c.hypeText, radius: m.pillRadius, paddingX: m.rowButtonPaddingX, shadow: undefined },
    poke: { bg: colors.accent, fg: colors.onAccent, radius: m.pillRadius, paddingX: m.pokePaddingX, shadow: c.pokeShadow },
    ink: { bg: ink.inkButtonBg, fg: ink.inkButtonText, radius: m.rowButtonRadius, paddingX: m.rowButtonPaddingX, shadow: undefined },
  }[variant];
  const lg = size === 'lg';
  const height = lg ? m.rowButtonHeightLg : m.rowButtonHeight;
  const radius = wide ? m.rowButtonRadius : lg ? m.rowButtonRadiusLg : look.radius;
  const paddingX = wide || lg ? m.rowButtonPaddingXWide : look.paddingX;
  const iconOnly = !!Icon && !title;
  const inactive = disabled || loading;

  return (
    <PressableScale
      onPress={onPress}
      haptic="light"
      disabled={inactive}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      aria-disabled={inactive}
      aria-busy={loading}
      hitSlop={(layout.minTouchTarget - height) / 2}
      style={({ pressed }) => [
        styles.button,
        {
          height,
          backgroundColor: look.bg,
          borderRadius: radius,
          paddingHorizontal: iconOnly ? 0 : paddingX,
          width: iconOnly ? height : undefined,
          opacity: disabled ? componentMetrics.disabledOpacity : 1,
        },
        // Dürt hapı: tok gölge, basılınca aşağı iner; diğerleri basılınca solar
        look.shadow
          ? pressed
            ? { transform: [{ translateY: m.pokeShadow }] }
            : flatShadowStyle(m.pokeShadow, look.shadow)
          : pressed && styles.pressed,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator size="small" color={look.fg} />
      ) : iconOnly ? (
        <Icon color={look.fg} size={m.dismissIconSize} strokeWidth={m.dismissIconStrokeWidth} />
      ) : (
        <>
          {Icon && <Icon color={look.fg} size={m.rowButtonIconSize} strokeWidth={m.rowButtonIconStrokeWidth} />}
          <Text style={[cardTypography.rowButton, { color: look.fg }]}>{title}</Text>
        </>
      )}
    </PressableScale>
  );
}

// Satır ve liste kartı -------------------------------------------------------------------------------

/** Satırın sağındaki hazır aksiyonlar */
export type FriendRowAction =
  | { type: 'poke'; onPress: () => void; disabled?: boolean }
  | { type: 'hype'; onPress: () => void }
  /** Gelen istek: Kabul et + sil; onAccept yoksa giden istek (yalnızca geri çek) */
  | { type: 'request'; onAccept?: () => void; onDismiss: () => void; accepting?: boolean; dismissing?: boolean }
  | { type: 'add'; onPress: () => void; loading?: boolean }
  | { type: 'sent' };

type FriendRowProps = {
  person: FriendRowPerson;
  /** Bugünkü durum: pending → kesikli turuncu halka, done → tik rozeti; yoksa düz avatar */
  status?: 'pending' | 'done' | null;
  /** Alt satır: "@kullanıcı · 3 ortak", "11 gün seri · telefonsuz sabah" */
  sub?: string;
  /** Avatar + ad alanına basınca (profil) */
  onPress?: () => void;
  accessibilityLabel?: string;
  action?: FriendRowAction;
  /** Hazır aksiyonlar yetmezse sağ taraf (action yerine) */
  trailing?: ReactNode;
  /** Altında ayraç çizgisi (listede son satır hariç) */
  divider?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** 62 px kişi satırı: halkalı avatar, ad + alt bilgi, sağda aksiyon */
export function FriendRow({ person, status, sub, onPress, accessibilityLabel, action, trailing, divider, style }: FriendRowProps) {
  const { colors, scheme } = useTheme();
  const body = (
    <>
      <Avatar
        name={person.displayName}
        tint={person.avatarTint}
        url={person.avatarUrl}
        size={m.rowAvatar}
        ring={status === 'pending' ? 'pending' : null}
        badge={status === 'done'}
        initialStyle={cardTypography.rowAvatarInitial}
        decorative
      />
      <View style={styles.texts}>
        <Text numberOfLines={1} style={[cardTypography.rowTitle, { color: colors.text }]}>
          {person.displayName}
        </Text>
        {!!sub && (
          <Text numberOfLines={1} style={[cardTypography.rowSub, { color: colors.textSecondary }]}>
            {sub}
          </Text>
        )}
      </View>
    </>
  );
  const label = accessibilityLabel ?? (sub ? `${person.displayName}, ${sub}` : person.displayName);

  return (
    <View
      style={[
        styles.row,
        divider && { borderBottomWidth: borderWidth.thin, borderBottomColor: cardColors[scheme].rowDivider },
        style,
      ]}>
      {onPress ? (
        <PressableScale
          static
          onPress={onPress}
          accessibilityRole="button"
          accessibilityLabel={label}
          style={({ pressed }) => [styles.main, pressed && styles.pressed]}>
          {body}
        </PressableScale>
      ) : (
        <View accessible accessibilityLabel={label} style={styles.main}>
          {body}
        </View>
      )}
      {action ? <RowAction action={action} name={person.displayName} /> : trailing}
    </View>
  );
}

function RowAction({ action, name }: { action: FriendRowAction; name: string }) {
  const t = useT();
  const f = t.components.friendRow;
  switch (action.type) {
    case 'poke':
      return (
        <FriendRowButton
          title={t.common.poke}
          variant="poke"
          onPress={action.onPress}
          disabled={action.disabled}
          accessibilityLabel={f.pokeA11y(name)}
        />
      );
    case 'hype':
      return (
        <FriendRowButton title={t.common.hype} variant="hype" onPress={action.onPress} accessibilityLabel={f.hypeA11y(name)} />
      );
    case 'request':
      return (
        <>
          {action.onAccept && (
            <FriendRowButton
              title={t.common.accept}
              variant="action"
              onPress={action.onAccept}
              loading={action.accepting}
              accessibilityLabel={f.acceptA11y(name)}
            />
          )}
          <FriendRowButton
            title=""
            variant="muted"
            icon={CloseIcon}
            onPress={action.onDismiss}
            loading={action.dismissing}
            accessibilityLabel={action.onAccept ? f.dismissRequest : f.withdrawRequest}
          />
        </>
      );
    case 'add':
      return (
        <FriendRowButton
          title={f.add}
          variant="action"
          onPress={action.onPress}
          loading={action.loading}
          accessibilityLabel={f.addA11y(name)}
        />
      );
    case 'sent':
      return <FriendRowButton title={f.sent} variant="muted" disabled />;
  }
}

/** Satırları saran kart: yüzey, 1 px kenar, köşe 20 */
export function FriendList({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { colors } = useTheme();
  return <View style={[styles.list, { backgroundColor: colors.surface }, surfaceStyle(colors), style]}>{children}</View>;
}

// Şerit öğesi (Bugün) --------------------------------------------------------------------------------

type FriendBubbleProps = {
  person: FriendRowPerson;
  /** Bugünü tamamladı: yeşil halka + tik ve ad; değilse kesikli turuncu halka + "Dürt" hapı */
  done: boolean;
  /** Bekleyen arkadaşa dokununca (Dürt) */
  onPoke?: () => void;
  /** Tamamlayan arkadaşa dokununca (ör. profil); verilmezse dokunulmaz */
  onPress?: () => void;
};

/** Yatay arkadaş şeridindeki öğe: 54 px halkalı avatar, altında ad ya da "Dürt" */
export function FriendBubble({ person, done, onPoke, onPress }: FriendBubbleProps) {
  const { colors } = useTheme();
  const t = useT();
  const handler = done ? onPress : onPoke;
  return (
    <PressableScale
      onPress={handler}
      disabled={!handler}
      accessibilityRole={handler ? 'button' : undefined}
      accessibilityLabel={
        done ? t.components.friendRow.bubbleDone(person.displayName) : t.components.friendRow.bubblePending(person.displayName)
      }
      style={({ pressed }) => [styles.bubble, pressed && styles.pressed]}>
      <Avatar
        name={person.displayName}
        tint={person.avatarTint}
        url={person.avatarUrl}
        size={m.bubbleAvatar}
        ring={done ? 'done' : 'pending'}
        badge={done}
        badgeBorderColor={colors.background}
        decorative
      />
      {done ? (
        <Text numberOfLines={1} style={[cardTypography.bubbleName, { color: colors.text }]}>
          {person.displayName}
        </Text>
      ) : (
        <View style={[styles.poke, { backgroundColor: colors.accent }]}>
          <Text style={[cardTypography.bubblePoke, { color: colors.onAccent }]}>{t.common.poke}</Text>
        </View>
      )}
    </PressableScale>
  );
}

/** Şeridin sonundaki "Davet et": kesikli gri halka ve artı */
export function InviteBubble({ onPress, label: labelProp }: { onPress?: () => void; label?: string }) {
  const { colors } = useTheme();
  const t = useT();
  const label = labelProp ?? t.components.friendRow.invite;
  return (
    <PressableScale
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.bubble, pressed && styles.pressed]}>
      <AddAvatar size={m.bubbleAvatar} />
      <Text numberOfLines={1} style={[cardTypography.bubbleName, { color: colors.textSecondary }]}>
        {label}
      </Text>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  list: {
    borderRadius: m.listRadius,
    borderWidth: borderWidth.thin,
    overflow: 'hidden',
  },
  row: {
    minHeight: m.rowHeight,
    paddingLeft: m.rowPaddingLeft,
    paddingRight: m.rowPaddingRight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: m.rowGap,
  },
  main: {
    flex: 1,
    minWidth: 0,
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center',
    gap: m.rowGap,
  },
  texts: {
    flex: 1,
    minWidth: 0,
  },
  pressed: {
    opacity: m.pressedOpacity,
  },
  button: {
    flexShrink: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: m.rowButtonIconGap,
  },
  bubble: {
    width: m.bubbleWidth,
    alignItems: 'center',
    gap: m.bubbleGap,
  },
  poke: {
    paddingVertical: m.bubblePokePaddingY,
    paddingHorizontal: m.bubblePokePaddingX,
    borderRadius: m.bubblePokeRadius,
  },
});
