import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { RollingText } from '@/components/RollingText';
import { typography, useTheme } from '@/theme';

type Props = {
  title: string;
  /** Sağdaki kısa bilgi ("1/3 tamam") */
  detail?: string;
  detailColor?: string;
  style?: StyleProp<ViewStyle>;
};

// Bölüm başlığı: solda Baloo başlık, sağda taban çizgisine hizalı kısa bilgi.
export default function SectionHeader({ title, detail, detailColor, style }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.row, style]}>
      <Text
        accessibilityRole="header"
        style={[typography.sectionTitle, styles.title, { color: colors.text }]}>
        {title}
      </Text>
      {detail ? (
        <RollingText value={detail} style={[typography.captionStrong, { color: detailColor ?? colors.textSecondary }]} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  // CSS'teki gibi başlık daralabilsin (RN'de flexShrink varsayılanı 0)
  title: {
    flexShrink: 1,
  },
});
