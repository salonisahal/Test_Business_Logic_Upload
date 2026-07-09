import React, { useState } from 'react';
import { Dimensions, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { testimonials } from '../data/mockData';

const { width } = Dimensions.get('window');

export default function TestimonialsScreen() {
  const [index, setIndex] = useState(0);
  const [selectedOutcome, setSelectedOutcome] = useState('');

  return (
    <SafeAreaView style={[styles.safe, Platform.OS === 'web' && styles.safeWeb]}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <Text style={styles.title}>Customer stories</Text>
        <ScrollView
          horizontal
          directionalLockEnabled
          decelerationRate="fast"
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(event) => {
            const nextIndex = Math.round(event.nativeEvent.contentOffset.x / (width - s(8)));
            setIndex(nextIndex);
          }}
          contentContainerStyle={styles.scrollContent}
        >
          {testimonials.map((item) => (
            <View key={item.id} style={[styles.card, { width: width - s(8) }]}> 
              <View style={styles.avatar}>
                <Ionicons name="person" size={20} color={colors.textInverse} />
              </View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.role}>{item.role} · {item.company}</Text>
              <Text style={styles.review}>“{item.review}”</Text>
              <View style={styles.ratingRow}>
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Ionicons
                    key={`${item.id}-${idx}`}
                    name={idx < item.rating ? 'star' : 'star-outline'}
                    size={16}
                    color={colors.warning}
                  />
                ))}
              </View>
              <Pressable
                onPress={() => setSelectedOutcome(item.outcome)}
                android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
                style={({ pressed }) => [styles.outcome, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
              >
                <Text style={styles.outcomeText}>{item.outcome}</Text>
              </Pressable>
            </View>
          ))}
        </ScrollView>
        <View style={styles.dots}>
          {testimonials.map((item, idx) => (
            <View key={item.id} style={[styles.dot, idx === index && styles.dotActive]} />
          ))}
        </View>
        {selectedOutcome ? <Text style={styles.outcomeNote}>Latest outcome: {selectedOutcome}</Text> : null}
      </View>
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
    padding: s(4),
    gap: s(3),
  },
  title: {
    fontSize: s(6),
    lineHeight: s(6) * 1.2,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.textPrimary,
    fontFamily: 'Inter-Bold',
  },
  scrollContent: {
    gap: s(3),
  },
  card: {
    padding: s(4),
    borderRadius: s(3),
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    gap: s(2),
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
    letterSpacing: -0.5,
    color: colors.textPrimary,
    fontFamily: 'Inter-Bold',
  },
  role: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Medium',
  },
  review: {
    fontSize: s(4),
    lineHeight: s(4) * 1.4,
    fontWeight: '400',
    letterSpacing: 0.2,
    color: colors.textPrimary,
    fontFamily: 'Inter-Regular',
  },
  ratingRow: {
    flexDirection: 'row',
    gap: s(1),
  },
  outcome: {
    alignSelf: 'flex-start',
    paddingHorizontal: s(3),
    paddingVertical: s(1),
    borderRadius: s(2),
    backgroundColor: colors.primaryLight,
  },
  outcomeText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    color: colors.primary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: s(2),
  },
  dot: {
    width: s(2),
    height: s(2),
    borderRadius: s(1),
    backgroundColor: colors.border,
  },
  dotActive: {
    backgroundColor: colors.primary,
  },
  outcomeNote: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    letterSpacing: 0.2,
    color: colors.textSecondary,
    textAlign: 'center',
    fontFamily: 'Inter-Medium',
  },
});
