import React, {useState} from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    View,
} from 'react-native';
import { COLORS, RADII, SPACING, TOUCH_TARGET_MIN} from '../../theme/tokens';

type LabeledInputProps = TextInputProps & {
    label: string;
    error? :string;
}

export function LabeledInput(
    {
        label,
        error,
        style,
        onFocus,
        onBlur,
        ...inputProps
    }: LabeledInputProps) {
        const [isFocused, setIsFocused] = useState(false);

        return (
        <View>
            <Text style={styles.label}>{label}</Text>

            <TextInput
            {...inputProps}
            placeholderTextColor={COLORS.textMuted}
            onFocus={
                (e) => {
                    setIsFocused(true);
                    onFocus?.(e);
                }
            }
            onBlur={
                (e) => {
                    setIsFocused(false);
                    onBlur?.(e);
                }
            }
            style={[
                styles.input,
                isFocused && styles.inputFocused,
                Boolean(error) && styles.inputError,
                style,
            ]}
            />

            {error ? <Text>{error}</Text> : null}
        </View>
        );
    }

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    gap: SPACING.xs + 2, // ~6dp between label and field
  },
  label: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '600',
  },
  input: {
    width: '100%',
    minHeight: TOUCH_TARGET_MIN,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    color: COLORS.textPrimary,
    fontSize: 15,
  },
  inputFocused: {
    borderColor: COLORS.primary,
  },
  inputError: {
    borderColor: '#862D3C', // matches "Out of stock" alert red in your tokens
  },
  errorText: {
    color: '#862D3C',
    fontSize: 12,
    lineHeight: 16,
  },
});