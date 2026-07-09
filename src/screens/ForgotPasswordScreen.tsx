import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import PrimaryButton from '../components/PrimaryButton';

export default function ForgotPasswordScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, 'ForgotPassword'>>();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleReset = () => {
    if (!email.trim()) {
      setStatus('Please enter your email to continue.');
      return;
    }
    setStatus('Password reset link sent. Check your inbox.');
  };

  return (
    <SafeAreaView style={[styles.safe, Platform.OS === 'web' && styles.safeWeb]}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Reset password</Text>
          <Text style={styles.subtitle}>We will email you a secure reset link.</Text>
        </View>
        <View style={styles.form}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="you@company.com"
            placeholderTextColor={colors.textDisabled}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="done"
            underlineColorAndroid="transparent"
            selectionColor={colors.primary}
            style={styles.input}
          />
          {status ? <Text style={styles.status}>{status}</Text> : null}
          <PrimaryButton label="Send reset link" onPress={handleReset} />
          <Pressable
            onPress={() => navigation.goBack()}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [styles.link, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.linkText}>Back to login</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  safeWeb: {
    overflow: 'hidden',
    maxHeight: '100vh' as any,
  },
  container: {
    flex: 1,
    padding: s(4),
    justifyContent: 'center',
    gap: s(5),
  },
  header: {
    gap: s(2),
  },
  title: {
    fontSize: s(6),
    lineHeight: s(6) * 1.2,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.textPrimary,
    fontFamily: 'Inter-Bold',
  },
  subtitle: {
    fontSize: s(4),
    lineHeight: s(4) * 1.4,
    fontWeight: '400',
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Regular',
  },
  form: {
    gap: s(2),
  },
  label: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
  input: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    borderRadius: s(2),
    paddingHorizontal: s(3),
    paddingVertical: s(3),
    backgroundColor: colors.surface,
    fontSize: s(4),
    lineHeight: s(4) * 1.4,
    color: colors.textPrimary,
    fontFamily: 'Inter-Regular',
  },
  status: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    color: colors.info,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Medium',
  },
  link: {
    alignSelf: 'center',
    padding: s(1),
  },
  linkText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    color: colors.primary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
});
