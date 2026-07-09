import React, { useState } from 'react';
import { FlatList, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { FeatureItem } from '../types';
import { features } from '../data/mockData';
import Card from '../components/Card';

export default function FeaturesScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, 'Features'>>();
  const [items] = useState<FeatureItem[]>(features);

  return (
    <SafeAreaView style={[styles.safe, Platform.OS === 'web' && styles.safeWeb]}>
      <StatusBar style="dark" />
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card
            style={styles.card}
            onPress={() => navigation.navigate('FeatureDetail', { id: item.id })}
          >
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardSummary}>{item.summary}</Text>
            <View style={styles.usageRow}>
              <View style={styles.usageBase}>
                <View style={[styles.usageFill, { width: `${item.usagePercent}%` }]} />
              </View>
              <Text style={styles.usageText}>{item.usagePercent}% adoption</Text>
            </View>
          </Card>
        )}
        ListHeaderComponent={<Text style={styles.title}>Features</Text>}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.content}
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
  content: {
    padding: s(4),
    paddingBottom: s(6),
  },
  title: {
    fontSize: s(6),
    lineHeight: s(6) * 1.2,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.textPrimary,
    fontFamily: 'Inter-Bold',
    marginBottom: s(3),
  },
  card: {
    gap: s(2),
  },
  cardTitle: {
    fontSize: s(4),
    lineHeight: s(4) * 1.2,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.textPrimary,
    fontFamily: 'Inter-Bold',
  },
  cardSummary: {
    fontSize: s(4),
    lineHeight: s(4) * 1.4,
    fontWeight: '400',
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Regular',
  },
  usageRow: {
    gap: s(1),
  },
  usageBase: {
    height: s(2),
    backgroundColor: colors.primaryLight,
    borderRadius: s(2),
  },
  usageFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: s(2),
  },
  usageText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Medium',
  },
  separator: {
    height: s(2),
  },
});
