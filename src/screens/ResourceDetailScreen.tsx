import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { resources } from '../data/mockData';

export default function ResourceDetailScreen() {
  const route = useRoute<RouteProp<RootStackParamList, 'ResourceDetail'>>();
  const resource = resources.find((item) => item.id === route.params.id);
  const [bookmarked, setBookmarked] = useState(false);

  if (!resource) {
    return (
      <SafeAreaView style={[styles.safe, Platform.OS === 'web' && styles.safeWeb]}>
        <StatusBar style="dark" />
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Resource not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, Platform.OS === 'web' && styles.safeWeb]}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.type}>{resource.type}</Text>
            <Text style={styles.title}>{resource.title}</Text>
          </View>
          <Pressable
            onPress={() => setBookmarked((prev) => !prev)}
            android_ripple={{ color: 'rgba(0,0,0,0.08)', borderless: true }}
            style={({ pressed }) => [styles.bookmark, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Ionicons name={bookmarked ? 'bookmark' : 'bookmark-outline'} size={22} color={colors.primary} />
          </Pressable>
        </View>
        <Text style={styles.summary}>{resource.summary}</Text>
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>What you will learn</Text>
          <Text style={styles.infoText}>Practical steps, templates, and workflows to apply this resource in your SaaS team.</Text>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Time to read</Text>
          <Text style={styles.infoText}>{resource.readTime}</Text>
        </View>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  type: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: colors.primary,
    fontFamily: 'Inter-Bold',
  },
  title: {
    fontSize: s(6),
    lineHeight: s(6) * 1.2,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.textPrimary,
    fontFamily: 'Inter-Bold',
  },
  bookmark: {
    padding: s(1),
  },
  summary: {
    fontSize: s(4),
    lineHeight: s(4) * 1.4,
    fontWeight: '400',
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Regular',
  },
  infoCard: {
    padding: s(3),
    borderRadius: s(3),
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    gap: s(1),
  },
  infoTitle: {
    fontSize: s(4),
    lineHeight: s(4) * 1.4,
    fontWeight: '600',
    letterSpacing: 0.2,
    color: colors.textPrimary,
    fontFamily: 'Inter-SemiBold',
  },
  infoText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '400',
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Regular',
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: s(4),
    lineHeight: s(4) * 1.4,
    fontWeight: '600',
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-SemiBold',
  },
});
