import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADII, SPACING } from '../../theme/tokens';

type InfoBannerProps = {
    title: string;
    message: string;
};

export function InfoBanner({ title, message }: InfoBannerProps) {
  return (
    <View style={styles.container} accessible>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: COLORS.infoBg,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    gap: SPACING.xs,
  },
  title: {
    color: COLORS.infoText,
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 18,
  },
  message: {
    color: COLORS.infoText,
    fontSize: 13,
    lineHeight: 19,
  },
});