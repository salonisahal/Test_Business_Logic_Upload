import React from 'react';
import { StyleSheet, Text, View, Platform } from 'react-native';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface StatCardProps {
  title: string;
  value: string;
  delta: string;
  accentColor: string;
}

export default function StatCard({ title, value, delta, accentColor }: StatCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.value}>{value}</Text>
      <Text style={[styles.delta, { color: accentColor }]}>{delta}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: s(3),
    borderRadius: s(3),
    backgroundColor: colors.card,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
      },
      android: { elevation: 4 },
      default: {},
    }),
  },
  title: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
  value: {
    fontSize: s(5),
    lineHeight: s(5) * 1.2,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.textPrimary,
    fontFamily: 'Inter-Bold',
    marginTop: s(1),
  },
  delta: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
    marginTop: s(1),
  },
});
