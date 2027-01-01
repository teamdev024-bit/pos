import React from "react";
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, SPACING } from '../../theme/tokens';

type SectionHeaderProps = {
    kicker: string;
    title: string;
    subtitle: string;
};

export function SectionHeader ({ kicker, title, subtitle }: SectionHeaderProps) {
    return(
        <View style={styles.container}>
            <Text style={styles.kicker}>{kicker}</Text>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
    )
}
// this is for css styling and creating style objects 
const styles = StyleSheet.create({
  container: {
    gap: SPACING.xs + 2, // ~6dp vertical rhythm between kicker, H1, subtitle
  },
  kicker: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 38,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 15,
    lineHeight: 22,
  },
});