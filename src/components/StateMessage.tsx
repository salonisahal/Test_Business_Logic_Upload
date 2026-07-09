import React from 'react';
import { Pressable, StyleSheet, Text, View, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface StateMessageProps {
  title: string;
  description: string;
  actionLabel?: string;
  onActionPress?: () => void;
  iconName: keyof typeof Ionicons.glyphMap;
}

export default function StateMessage({ title, description, actionLabel, onActionPress, iconName }: StateMessageProps) {
  return (
    <View style={styles.container}>
      <Ionicons name={iconName} size={32} color={colors.primary} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      {actionLabel && onActionPress ? (
        <Pressable
          onPress={onActionPress}
          android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
          style={({ pressed }) => [styles.action, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
        >
          <Text style={styles.actionText}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: s(4),
    borderRadius: s(3),
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    gap: s(2),
  },
  title: {
    fontSize: s(4),
    lineHeight: s(4) * 1.2,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.textPrimary,
    fontFamily: 'Inter-Bold',
  },
  description: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '400',
    letterSpacing: 0.2,
    color: colors.textSecondary,
    textAlign: 'center',
    fontFamily: 'Inter-Regular',
  },
  action: {
    paddingHorizontal: s(3),
    paddingVertical: s(2),
    borderRadius: s(2),
    backgroundColor: colors.primaryLight,
  },
  actionText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    letterSpacing: 0.2,
    color: colors.primary,
    fontFamily: 'Inter-SemiBold',
  },
});
