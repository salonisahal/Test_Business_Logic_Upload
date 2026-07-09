import React from 'react';
import { Pressable, StyleSheet, View, ViewStyle, Platform } from 'react-native';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface CardProps {
  onPress?: () => void;
  children: React.ReactNode;
  style?: ViewStyle;
}

export default function Card({ onPress, children, style }: CardProps) {
  return (
    <View style={[styles.card, style]}>
      {onPress ? (
        <Pressable
          onPress={onPress}
          android_ripple={{ color: 'rgba(0,0,0,0.06)' }}
          style={StyleSheet.absoluteFillObject}
        />
      ) : null}
      <View pointerEvents={onPress ? 'none' : 'auto'}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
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
});
