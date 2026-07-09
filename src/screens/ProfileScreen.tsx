import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import PrimaryButton from '../components/PrimaryButton';

export default function ProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, 'Profile'>>();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [plan, setPlan] = useState('Professional');

  const clearData = () => {
    setNotificationsEnabled(false);
    setDarkMode(false);
    setPlan('Starter');
  };

  return (
    <SafeAreaView style={[styles.safe, Platform.OS === 'web' && styles.safeWeb]}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={24} color={colors.textInverse} />
          </View>
          <View>
            <Text style={styles.name}>Jordan Lee</Text>
            <Text style={styles.email}>jordan@saas.io</Text>
          </View>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Plan</Text>
          <View style={styles.rowBetween}>
            <Text style={styles.rowLabel}>{plan}</Text>
            <Pressable
              onPress={() => navigation.navigate('Pricing')}
              android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
              style={({ pressed }) => [styles.link, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
            >
              <Text style={styles.linkText}>Change</Text>
            </Pressable>
          </View>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <Pressable
            onPress={() => setNotificationsEnabled((prev) => !prev)}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [styles.rowBetween, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.rowLabel}>Notifications</Text>
            <Text style={styles.rowValue}>{notificationsEnabled ? 'On' : 'Off'}</Text>
          </Pressable>
          <Pressable
            onPress={() => setDarkMode((prev) => !prev)}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [styles.rowBetween, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.rowLabel}>Theme</Text>
            <Text style={styles.rowValue}>{darkMode ? 'Dark' : 'Light'}</Text>
          </Pressable>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <Pressable
            onPress={() => navigation.navigate('Contact')}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [styles.rowBetween, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.rowLabel}>Contact us</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
          </Pressable>
          <Pressable
            onPress={() => navigation.navigate('Notifications')}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [styles.rowBetween, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.rowLabel}>Notification center</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
          </Pressable>
          <Pressable
            onPress={() => navigation.navigate('Testimonials')}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [styles.rowBetween, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.rowLabel}>Testimonials</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
          </Pressable>
        </View>
        <PrimaryButton label="Clear local data" onPress={clearData} />
        <Pressable
          onPress={() => navigation.replace('Login')}
          android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
          style={({ pressed }) => [styles.logout, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
        >
          <Text style={styles.logoutText}>Log out</Text>
        </Pressable>
      </ScrollView>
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
  content: {
    padding: s(4),
    paddingBottom: s(6),
    gap: s(3),
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(3),
    padding: s(3),
    borderRadius: s(3),
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  avatar: {
    width: s(10),
    height: s(10),
    borderRadius: s(5),
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: s(4),
    lineHeight: s(4) * 1.2,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    fontFamily: 'Inter-Bold',
  },
  email: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '400',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Regular',
    marginTop: s(1),
  },
  section: {
    backgroundColor: colors.surface,
    borderRadius: s(3),
    padding: s(3),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    gap: s(2),
  },
  sectionTitle: {
    fontSize: s(4),
    lineHeight: s(4) * 1.4,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    fontFamily: 'Inter-Bold',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: s(1),
  },
  rowLabel: {
    fontSize: s(4),
    lineHeight: s(4) * 1.4,
    fontWeight: '500',
    color: colors.textPrimary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Medium',
  },
  rowValue: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    color: colors.primary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
  link: {
    paddingHorizontal: s(2),
    paddingVertical: s(1),
    borderRadius: s(2),
    backgroundColor: colors.primaryLight,
  },
  linkText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    color: colors.primary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
  logout: {
    alignItems: 'center',
    paddingVertical: s(2),
  },
  logoutText: {
    fontSize: s(4),
    lineHeight: s(4) * 1.4,
    fontWeight: '600',
    color: colors.error,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
});
