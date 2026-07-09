import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../navigation';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import PrimaryButton from '../components/PrimaryButton';

export default function LoginScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, 'Login'>>();
  const [email, setEmail] = useState('demo@saas.com');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (email.trim() === 'demo@saas.com' && password === 'password') {
      setError('');
      navigation.replace('MainTabs');
      return;
    }
    setError('Invalid credentials. Try demo@saas.com / password.');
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
          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.subtitle}>Sign in to keep your workspace in sync.</Text>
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
          <Text style={styles.label}>Password</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            placeholderTextColor={colors.textDisabled}
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry
            returnKeyType="done"
            underlineColorAndroid="transparent"
            selectionColor={colors.primary}
            style={styles.input}
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <PrimaryButton label="Sign In" onPress={handleLogin} />
          <Pressable
            onPress={() => navigation.navigate('ForgotPassword')}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [styles.link, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.linkText}>Forgot password?</Text>
          </Pressable>
          <View style={styles.socialSection}>
            <Text style={styles.socialTitle}>Or continue with</Text>
            <View style={styles.socialRow}>
              <Pressable
                onPress={() => setError('Apple sign-in placeholder')}
                android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
                style={({ pressed }) => [styles.socialButton, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
              >
                <Ionicons name="logo-apple" size={20} color={colors.textPrimary} />
                <Text style={styles.socialText}>Apple</Text>
              </Pressable>
              <Pressable
                onPress={() => setError('Google sign-in placeholder')}
                android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
                style={({ pressed }) => [styles.socialButton, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
              >
                <Ionicons name="logo-google" size={20} color={colors.textPrimary} />
                <Text style={styles.socialText}>Google</Text>
              </Pressable>
            </View>
          </View>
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
  error: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    color: colors.error,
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
  socialSection: {
    gap: s(2),
    alignItems: 'center',
  },
  socialTitle: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Medium',
  },
  socialRow: {
    flexDirection: 'row',
    gap: s(3),
  },
  socialButton: {
    flexDirection: 'row',
    gap: s(2),
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    paddingHorizontal: s(3),
    paddingVertical: s(2),
    borderRadius: s(2),
    backgroundColor: colors.surface,
  },
  socialText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    color: colors.textPrimary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
});
