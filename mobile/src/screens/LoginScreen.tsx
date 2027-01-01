import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    View,
} from 'react-native';
//import components from auth/...
import { SafeAreaView } from 'react-native-safe-area-context';
import { ActionButton } from '../components/auth/ActionButton';
import { BrandBadge } from '../components/auth/BrandBadge';
import { InfoBanner } from '../components/auth/InfoBanner';
import { LabeledInput } from '../components/auth/LabeledInput';
import { SectionHeader } from '../components/auth/SectionHeader';
import { COLORS, SPACING } from '../theme/tokens';

export function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [submitting, setSubmitting] = useState(false);

        const handleSignIn = () => {
            setSubmitting(true);
            // Placeholder UI flow: replace with auth/session logic next.
            setTimeout(() => setSubmitting(false), 600);
        };

        const handleCreateAccount = () => {
            //navigate to register screen once wired
        };

return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            <BrandBadge letter="M" />

            <SectionHeader
              kicker="MINGALA / POINT OF SALE"
              title="Welcome back"
              subtitle="Sign in to open your register."
            />

            <View style={styles.form}>
              <LabeledInput
                label="Email address"
                value={email}
                onChangeText={setEmail}
                placeholder="owner@mingala.shop"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                textContentType="emailAddress"
              />

              <LabeledInput
                label="Password"
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                secureTextEntry
                textContentType="password"
              />
            </View>

            <View style={styles.actions}>
              <ActionButton
                title="Sign in"
                variant="primary"
                loading={submitting}
                onPress={handleSignIn}
              />

              <ActionButton
                title="New shop? Create an account"
                variant="secondary"
                disabled={submitting}
                onPress={handleCreateAccount}
              />
            </View>

            <InfoBanner
              title="First sign-in requires internet"
              message="Already signed in on this device? You can keep selling offline."
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  content: {
    width: '100%',
    gap: SPACING.xl,
  },
  form: {
    width: '100%',
    gap: SPACING.lg,
  },
  actions: {
    width: '100%',
    gap: SPACING.md,
  },
});