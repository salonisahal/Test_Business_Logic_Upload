import React, { useMemo, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { kpiMetrics } from '../data/mockData';
import TogglePill from '../components/TogglePill';
import SectionHeader from '../components/SectionHeader';
import StateMessage from '../components/StateMessage';

const filters = ['Daily', 'Weekly', 'Monthly'];

export default function DashboardScreen() {
  const [filter, setFilter] = useState(filters[1]);
  const [loading, setLoading] = useState(false);
  const metrics = useMemo(() => kpiMetrics.slice(0, 4), []);
  const engagementDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const isMetricsEmpty = metrics.length === 0;

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 800);
  };

  return (
    <SafeAreaView style={[styles.safe, Platform.OS === 'web' && styles.safeWeb]}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Dashboard</Text>
          <Pressable
            onPress={handleRefresh}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [styles.refresh, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Ionicons name="refresh" size={18} color={colors.primary} />
            <Text style={styles.refreshText}>{loading ? 'Refreshing...' : 'Refresh'}</Text>
          </Pressable>
        </View>
        <TogglePill options={filters} value={filter} onChange={setFilter} />
        {loading ? (
          <View style={styles.loadingCard}>
            <Text style={styles.loadingText}>Loading metrics...</Text>
          </View>
        ) : isMetricsEmpty ? (
          <StateMessage
            iconName="stats-chart-outline"
            title="No KPI data"
            description="Metrics will appear once new data is captured."
            actionLabel="Refresh"
            onActionPress={handleRefresh}
          />
        ) : (
          <View style={styles.metricStack}>
            {metrics.map((metric) => (
              <View key={metric.id} style={styles.metricRow}>
                <View>
                  <Text style={styles.metricTitle}>{metric.title}</Text>
                  <Text style={styles.metricValue}>{metric.value}</Text>
                </View>
                <View style={styles.metricBarWrapper}>
                  <View style={styles.metricBarBase}>
                    <View style={[styles.metricBarFill, { width: `${Math.min(100, 60 + metric.id.length * 4)}%` }]} />
                  </View>
                  <Text style={styles.metricDelta}>{metric.delta} {filter}</Text>
                </View>
              </View>
            ))}
          </View>
        )}
        <SectionHeader title="Engagement" actionLabel="View report" onActionPress={handleRefresh} />
        {loading ? (
          <View style={styles.loadingCard}>
            <Text style={styles.loadingText}>Loading engagement...</Text>
          </View>
        ) : engagementDays.length === 0 ? (
          <StateMessage
            iconName="pulse-outline"
            title="No engagement data"
            description="Check back after the next sync."
            actionLabel="Refresh"
            onActionPress={handleRefresh}
          />
        ) : (
          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>Team engagement</Text>
            <View style={styles.chartRow}>
              {engagementDays.map((day, index) => (
                <View key={day} style={styles.chartColumn}>
                  <View style={[styles.chartBar, { height: s(6 + index * 2) }]} />
                  <Text style={styles.chartLabel}>{day}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
        <SectionHeader title="Notifications" />
        {loading ? (
          <View style={styles.loadingCard}>
            <Text style={styles.loadingText}>Loading activity...</Text>
          </View>
        ) : (
          <StateMessage
            iconName="mail-unread-outline"
            title="All caught up"
            description="No new notifications for this period."
            actionLabel="Simulate"
            onActionPress={handleRefresh}
          />
        )}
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: s(6),
    lineHeight: s(6) * 1.2,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.textPrimary,
    fontFamily: 'Inter-Bold',
  },
  refresh: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(1),
    paddingHorizontal: s(2),
    paddingVertical: s(1),
    borderRadius: s(2),
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  refreshText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    color: colors.primary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
  metricStack: {
    gap: s(2),
  },
  metricRow: {
    padding: s(3),
    borderRadius: s(3),
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  metricTitle: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
  metricValue: {
    fontSize: s(5),
    lineHeight: s(5) * 1.2,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    fontFamily: 'Inter-Bold',
    marginTop: s(1),
  },
  metricBarWrapper: {
    marginTop: s(2),
    gap: s(1),
  },
  metricBarBase: {
    height: s(2),
    borderRadius: s(2),
    backgroundColor: colors.primaryLight,
  },
  metricBarFill: {
    height: '100%',
    borderRadius: s(2),
    backgroundColor: colors.primary,
  },
  metricDelta: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Medium',
  },
  chartCard: {
    padding: s(3),
    borderRadius: s(3),
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    gap: s(3),
  },
  chartTitle: {
    fontSize: s(4),
    lineHeight: s(4) * 1.2,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    fontFamily: 'Inter-Bold',
  },
  chartRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  chartColumn: {
    alignItems: 'center',
    gap: s(1),
  },
  chartBar: {
    width: s(3),
    borderRadius: s(2),
    backgroundColor: colors.primary,
  },
  chartLabel: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
  loadingCard: {
    padding: s(3),
    borderRadius: s(3),
    backgroundColor: colors.primaryLight,
  },
  loadingText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    color: colors.primary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Medium',
  },
});
