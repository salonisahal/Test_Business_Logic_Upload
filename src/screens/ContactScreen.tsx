import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import PrimaryButton from '../components/PrimaryButton';

export default function ContactScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    if (!name || !email || !message) {
      setStatus('Please complete all required fields.');
      return;
    }
    setLoading(true);
    setStatus('');
    setTimeout(() => {
      setLoading(false);
      setStatus('Message sent successfully.');
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
    }, 700);
  };

  return (
    <SafeAreaView style={[styles.safe, Platform.OS === 'web' && styles.safeWeb]}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Contact us</Text>
          <Text style={styles.subtitle}>Tell us about your team and we will respond within 24 hours.</Text>
          <View style={styles.form}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Full name"
              placeholderTextColor={colors.textDisabled}
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="next"
              underlineColorAndroid="transparent"
              selectionColor={colors.primary}
              style={styles.input}
            />
            <Text style={styles.label}>Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="you@company.com"
              placeholderTextColor={colors.textDisabled}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
              underlineColorAndroid="transparent"
              selectionColor={colors.primary}
              style={styles.input}
            />
            <Text style={styles.label}>Company</Text>
            <TextInput
              value={company}
              onChangeText={setCompany}
              placeholder="Company name"
              placeholderTextColor={colors.textDisabled}
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="next"
              underlineColorAndroid="transparent"
              selectionColor={colors.primary}
              style={styles.input}
            />
            <Text style={styles.label}>Message</Text>
            <TextInput
              value={message}
              onChangeText={setMessage}
              placeholder="How can we help?"
              placeholderTextColor={colors.textDisabled}
              autoCapitalize="sentences"
              autoCorrect={false}
              returnKeyType="done"
              underlineColorAndroid="transparent"
              selectionColor={colors.primary}
              style={styles.input}
            />
            {status ? <Text style={styles.status}>{status}</Text> : null}
            <PrimaryButton label={loading ? 'Sending...' : 'Submit'} onPress={handleSubmit} />
            <Pressable
              onPress={() => {
                setName('');
                setEmail('');
                setCompany('');
                setMessage('');
                setStatus('Form reset.');
              }}
              android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
              style={({ pressed }) => [styles.reset, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
            >
              <Text style={styles.resetText}>Reset form</Text>
            </Pressable>
          </View>
        </ScrollView>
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
  },
  content: {
    padding: s(4),
    paddingBottom: s(6),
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
    marginTop: s(2),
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
  reset: {
    alignSelf: 'center',
    padding: s(1),
  },
  resetText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    color: colors.primary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
});
