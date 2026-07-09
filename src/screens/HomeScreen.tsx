import React, { useMemo, useState } from 'react';
import { FlatList, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { activities, kpiMetrics } from '../data/mockData';
import { ActivityItem, KpiMetric } from '../types';
import HeaderBar from '../components/HeaderBar';
import StatCard from '../components/StatCard';
import SectionHeader from '../components/SectionHeader';

export default function HomeScreen() {
  const [items] = useState<ActivityItem[]>(activities);
  const [quickStatus, setQuickStatus] = useState('');
  const metrics = useMemo<KpiMetric[]>(() => kpiMetrics, []);

  return (
    <SafeAreaView style={[styles.safe, Platform.OS === 'web' && styles.safeWeb]}>
      <StatusBar style="dark" />
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.activityCard}>
            <View style={styles.activityHeader}>
              <Text style={styles.activityTitle}>{item.title}</Text>
              <View style={[styles.badge, styles[`badge_${item.status}`]]}>
                <Text style={styles.badgeText}>{item.status.toUpperCase()}</Text>
              </View>
            </View>
            <Text style={styles.activityDetail}>{item.detail}</Text>
            <Text style={styles.activityTime}>{item.time}</Text>
          </View>
        )}
        ListHeaderComponent={
          <View style={styles.headerWrapper}>
            <HeaderBar title="Overview" />
            <View style={styles.welcomeCard}>
              <Text style={styles.welcomeTitle}>Good afternoon, Jordan</Text>
              <Text style={styles.welcomeText}>Your workspace is trending upward this week.</Text>
              {quickStatus ? <Text style={styles.quickStatus}>{quickStatus}</Text> : null}
              <View style={styles.quickRow}>
                <Pressable
                  onPress={() => setQuickStatus('Automation flow launched')}
                  android_ripple={{ color: 'rgba(255,255,255,0.2)' }}
                  style={({ pressed }) => [styles.quickButton, pressed && Platform.OS === 'ios' && { opacity: 0.8 }]}
                >
                  <Ionicons name="flash" size={18} color={colors.textInverse} />
                  <Text style={styles.quickText}>Launch flow</Text>
                </Pressable>
                <Pressable
                  onPress={() => setQuickStatus('Team invites sent')}
                  android_ripple={{ color: 'rgba(255,255,255,0.2)' }}
                  style={({ pressed }) => [styles.quickButton, pressed && Platform.OS === 'ios' && { opacity: 0.8 }]}
                >
                  <Ionicons name="people" size={18} color={colors.textInverse} />
                  <Text style={styles.quickText}>Invite team</Text>
                </Pressable>
              </View>
            </View>
            <SectionHeader title="KPI snapshot" actionLabel="Refresh" onActionPress={() => setQuickStatus('KPI snapshot refreshed')} />
            <View style={styles.metricGrid}>
              {metrics.map((metric) => (
                <View key={metric.id} style={styles.metricItem}>
                  <StatCard
                    title={metric.title}
                    value={metric.value}
                    delta={metric.delta}
                    accentColor={metric.trend === 'down' ? colors.error : colors.success}
                  />
                </View>
              ))}
            </View>
            <SectionHeader title="Recent activity" />
          </View>
        }
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={Platform.OS === 'android'}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
      />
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
  listContent: {
    padding: s(4),
    paddingBottom: s(6),
  },
  headerWrapper: {
    gap: s(3),
  },
  welcomeCard: {
    backgroundColor: colors.primary,
    borderRadius: s(3),
    padding: s(4),
    gap: s(2),
    ...Platform.select({
      ios: {
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 8,
      },
      android: { elevation: 6 },
      default: {},
    }),
  },
  welcomeTitle: {
    fontSize: s(5),
    lineHeight: s(5) * 1.2,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.textInverse,
    fontFamily: 'Inter-Bold',
  },
  welcomeText: {
    fontSize: s(4),
    lineHeight: s(4) * 1.4,
    fontWeight: '400',
    letterSpacing: 0.2,
    color: colors.primaryLight,
    fontFamily: 'Inter-Regular',
  },
  quickStatus: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    letterSpacing: 0.2,
    color: colors.textInverse,
    fontFamily: 'Inter-SemiBold',
  },
  quickRow: {
    flexDirection: 'row',
    gap: s(2),
    marginTop: s(1),
  },
  quickButton: {
    flex: 1,
    flexDirection: 'row',
    gap: s(1),
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: s(2),
    borderRadius: s(2),
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  quickText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    letterSpacing: 0.2,
    color: colors.textInverse,
    fontFamily: 'Inter-SemiBold',
  },
  metricGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: s(2),
  },
  metricItem: {
    width: '48%',
  },
  activityCard: {
    backgroundColor: colors.surface,
    borderRadius: s(3),
    padding: s(3),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: s(1),
  },
  activityTitle: {
    fontSize: s(4),
    lineHeight: s(4) * 1.4,
    fontWeight: '600',
    color: colors.textPrimary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
  activityDetail: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '400',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Regular',
    marginBottom: s(1),
  },
  activityTime: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    color: colors.textDisabled,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Medium',
  },
  badge: {
    paddingHorizontal: s(2),
    paddingVertical: s(1),
    borderRadius: s(2),
  },
  badgeText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '700',
    color: colors.textInverse,
    letterSpacing: 1.2,
    fontFamily: 'Inter-Bold',
  },
  badge_success: {
    backgroundColor: colors.success,
  },
  badge_warning: {
    backgroundColor: colors.warning,
  },
  badge_info: {
    backgroundColor: colors.info,
  },
  separator: {
    height: s(2),
  },
});
