import React, { useMemo, useState } from 'react';
import { FlatList, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { resources } from '../data/mockData';
import { ResourceItem } from '../types';
import TogglePill from '../components/TogglePill';

const filters = ['All', 'Article', 'Tutorial', 'FAQ', 'Guide'];

export default function ResourcesScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, 'Resources'>>();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState(filters[0]);
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  const data = useMemo<ResourceItem[]>(() => {
    return resources.filter((item) => {
      const matchesType = filter === 'All' || item.type === filter;
      const matchesQuery = item.title.toLowerCase().includes(query.toLowerCase());
      return matchesType && matchesQuery;
    });
  }, [filter, query]);

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <SafeAreaView style={[styles.safe, Platform.OS === 'web' && styles.safeWeb]}>
      <StatusBar style="dark" />
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const isBookmarked = bookmarks.includes(item.id);
          return (
            <View style={styles.card}>
              <Pressable
                onPress={() => navigation.navigate('ResourceDetail', { id: item.id })}
                android_ripple={{ color: 'rgba(0,0,0,0.06)' }}
                style={StyleSheet.absoluteFillObject}
              />
              <View pointerEvents="none" style={styles.cardContent}>
                <Text style={styles.cardType}>{item.type}</Text>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSummary}>{item.summary}</Text>
                <Text style={styles.cardMeta}>{item.readTime}</Text>
              </View>
              <Pressable
                onPress={() => toggleBookmark(item.id)}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                android_ripple={{ color: 'rgba(0,0,0,0.08)', borderless: true }}
                style={({ pressed }) => [styles.bookmark, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
              >
                <Ionicons name={isBookmarked ? 'bookmark' : 'bookmark-outline'} size={20} color={colors.primary} />
              </Pressable>
            </View>
          );
        }}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Resources</Text>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search resources"
              placeholderTextColor={colors.textDisabled}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="search"
              underlineColorAndroid="transparent"
              selectionColor={colors.primary}
              style={styles.search}
            />
            <TogglePill options={filters} value={filter} onChange={setFilter} />
          </View>
        }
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
  header: {
    gap: s(3),
    marginBottom: s(2),
  },
  title: {
    fontSize: s(6),
    lineHeight: s(6) * 1.2,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.textPrimary,
    fontFamily: 'Inter-Bold',
  },
  search: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    borderRadius: s(2),
    paddingHorizontal: s(3),
    paddingVertical: s(3),
    backgroundColor: colors.surface,
    fontSize: s(4),
    lineHeight: s(4) * 1.4,
    color: colors.textPrimary,
    fontFamily: 'Inter-Regular',
  },
  card: {
    padding: s(3),
    borderRadius: s(3),
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    position: 'relative',
  },
  cardContent: {
    gap: s(1),
  },
  cardType: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: colors.primary,
    fontFamily: 'Inter-Bold',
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
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '400',
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Regular',
  },
  cardMeta: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    letterSpacing: 0.2,
    color: colors.textDisabled,
    fontFamily: 'Inter-Medium',
  },
  bookmark: {
    position: 'absolute',
    top: s(3),
    right: s(3),
  },
  separator: {
    height: s(2),
  },
});
