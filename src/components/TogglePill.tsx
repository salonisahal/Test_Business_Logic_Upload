import React from 'react';
import { Pressable, StyleSheet, Text, View, Platform } from 'react-native';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface TogglePillProps {
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

export default function TogglePill({ options, value, onChange }: TogglePillProps) {
  return (
    <View style={styles.container}>
      {options.map((option) => {
        const active = option === value;
        return (
          <Pressable
            key={option}
            onPress={() => onChange(option)}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [
              styles.pill,
              active && styles.pillActive,
              pressed && Platform.OS === 'ios' && { opacity: 0.8 },
            ]}
          >
            <Text style={[styles.pillText, active && styles.pillTextActive]}>{option}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: s(2),
    backgroundColor: colors.surface,
    borderRadius: s(3),
    padding: s(1),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  pill: {
    paddingHorizontal: s(3),
    paddingVertical: s(1),
    borderRadius: s(2),
  },
  pillActive: {
    backgroundColor: colors.primary,
  },
  pillText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-SemiBold',
  },
  pillTextActive: {
    color: colors.textInverse,
  },
});
