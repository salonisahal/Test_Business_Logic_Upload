import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { features } from '../data/mockData';

export default function FeatureDetailScreen() {
  const route = useRoute<RouteProp<RootStackParamList, 'FeatureDetail'>>();
  const feature = features.find((item) => item.id === route.params.id);

  if (!feature) {
    return (
      <SafeAreaView style={[styles.safe, Platform.OS === 'web' && styles.safeWeb]}>
        <StatusBar style="dark" />
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Feature not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, Platform.OS === 'web' && styles.safeWeb]}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>{feature.name}</Text>
          <Text style={styles.summary}>{feature.summary}</Text>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Benefits</Text>
          {feature.benefits.map((benefit) => (
            <View key={benefit} style={styles.bulletRow}>
              <View style={styles.dot} />
              <Text style={styles.bulletText}>{benefit}</Text>
            </View>
          ))}
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Workflows</Text>
          {feature.workflows.map((workflow, index) => (
            <Text key={workflow} style={styles.workflowText}>{`${index + 1}. ${workflow}`}</Text>
          ))}
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Usage</Text>
          <View style={styles.usageBase}>
            <View style={[styles.usageFill, { width: `${feature.usagePercent}%` }]} />
          </View>
          <Text style={styles.usageLabel}>{feature.usagePercent}% of teams enabled</Text>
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
    gap: s(4),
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
  summary: {
    fontSize: s(4),
    lineHeight: s(4) * 1.4,
    fontWeight: '400',
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Regular',
  },
  section: {
    gap: s(2),
    backgroundColor: colors.surface,
    padding: s(3),
    borderRadius: s(3),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  sectionTitle: {
    fontSize: s(4),
    lineHeight: s(4) * 1.2,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.textPrimary,
    fontFamily: 'Inter-Bold',
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(2),
  },
  dot: {
    width: s(2),
    height: s(2),
    borderRadius: s(1),
    backgroundColor: colors.primary,
  },
  bulletText: {
    fontSize: s(4),
    lineHeight: s(4) * 1.4,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Medium',
  },
  workflowText: {
    fontSize: s(4),
    lineHeight: s(4) * 1.4,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Medium',
  },
  usageBase: {
    height: s(2),
    borderRadius: s(2),
    backgroundColor: colors.primaryLight,
  },
  usageFill: {
    height: '100%',
    borderRadius: s(2),
    backgroundColor: colors.primary,
  },
  usageLabel: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Medium',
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
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
});
