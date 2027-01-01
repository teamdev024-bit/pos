import React from "react";
import {StyleSheet, Text, View } from 'react-native';
import {COLORS, RADII , TOUCH_TARGET_MIN } from '../../theme/tokens';

type BrandBadgeProps = {
    letter?: string;
};

export function BrandBadge({ letter = 'M' }: BrandBadgeProps) {
    return (
        <View style={styles.badge} accessibilityRole='image' accessibilityLabel={'${letter} logo'}>
            <Text style={styles.letter}>{letter}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    badge: {
        width: TOUCH_TARGET_MIN,
        height: TOUCH_TARGET_MIN,
        borderRadius: RADII.md,
        backgroundColor: COLORS.primary,
        alignItems: 'center', 
        justifyContent: 'center',
    },
    letter: {
        color: COLORS.white,
        fontSize: 22,
        fontWeight: '700',
        lineHeight: 26,
    },
});