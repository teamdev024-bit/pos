import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';
import { COLORS, RADII, SPACING, TOUCH_TARGET_MIN } from '../../theme/tokens';

type ButtonVariant = 'primary' | 'secondary';

type ActionButtonProps = {
    title: string;
    onPress: () => void;
    variant?: ButtonVariant;
    loading?: boolean;
    disabled?: boolean;
    style?: ViewStyle;
};

export function ActionButton({
    title,
    onPress,
    variant = 'primary' ,
    loading = false,
    disabled = false,
    style,
}: ActionButtonProps) {
    const isDisabled = disabled || loading;
    const isPrimary = variant === 'primary';

    return (
        <Pressable
        onPress={onPress}
        disabled={isDisabled}
        accessibilityRole="button"
        accessibilityState={{ disabled: isDisabled, busy: loading }}
        style={({ pressed }) => [
            styles.base,
            isPrimary ? styles.primary : styles.secondary,
            pressed && !isDisabled && (isPrimary ? styles.primaryPressed : styles.secondaryPressed),
            isDisabled && styles.disabled,
            style,
        ]}
        >
            {loading ?(
                <ActivityIndicator
                color={isPrimary ? COLORS.white : COLORS.primary}
                size="small"/>
            ) :(
                <Text
                style={[
                    styles.label,
                    isPrimary ? styles.primaryLabel : styles.secondaryLabel,
                ]}>
                    {title}
                </Text>
            )}
        </Pressable>
    );

}

//the css properties
const styles = StyleSheet.create({
  base: {
    width: '100%',
    minHeight: TOUCH_TARGET_MIN + 4, // 52dp for comfortable thumb taps
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: COLORS.primary,
  },
  primaryPressed: {
    backgroundColor: COLORS.primaryPressed,
  },
  secondary: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  secondaryPressed: {
    backgroundColor: COLORS.surfacePressed,
  },
  disabled: {
    opacity: 0.55,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
  },
  primaryLabel: {
    color: COLORS.white,
  },
  secondaryLabel: {
    color: COLORS.textPrimary,
  },
});