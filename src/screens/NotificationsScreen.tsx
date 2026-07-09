import React, { useState } from 'react';
import { FlatList, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { notifications as initialNotifications } from '../data/mockData';
import { NotificationItem } from '../types';
import StateMessage from '../components/StateMessage';

export default function NotificationsScreen() {
  const [items, setItems] = useState<NotificationItem[]>(initialNotifications);

  const markAllRead = () => {
    setItems((prev) => prev.map((item) => ({ ...item, read: true })));
  };

  const toggleRead = (id: string) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, read: !item.read } : item)));
  };

  const dismiss = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <SafeAreaView style={[styles.safe, Platform.OS === 'web' && styles.safeWeb]}>
      <StatusBar style="dark" />
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.titleRow}>
                <Ionicons
                  name={item.read ? 'mail-open-outline' : 'mail-unread-outline'}
                  size={18}
                  color={item.read ? colors.textDisabled : colors.primary}
                />
                <Text style={styles.cardTitle}>{item.title}</Text>
              </View>
              <Text style={styles.cardTime}>{item.time}</Text>
            </View>
            <Text style={styles.cardMessage}>{item.message}</Text>
            <View style={styles.cardActions}>
              <Pressable
                onPress={() => toggleRead(item.id)}
                android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
                style={({ pressed }) => [styles.action, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
              >
                <Text style={styles.actionText}>{item.read ? 'Mark unread' : 'Mark read'}</Text>
              </Pressable>
              <Pressable
                onPress={() => dismiss(item.id)}
                android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
                style={({ pressed }) => [styles.action, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
              >
                <Text style={styles.actionText}>Dismiss</Text>
              </Pressable>
            </View>
          </View>
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Notification Center</Text>
            <Text style={styles.subtitle}>Stay on top of product updates and account activity.</Text>
            <Pressable
              onPress={markAllRead}
              android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
              style={({ pressed }) => [styles.markAll, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
            >
              <Text style={styles.markAllText}>Mark all read</Text>
            </Pressable>
          </View>
        }
        ListEmptyComponent={
          <StateMessage
            iconName="checkmark-done-outline"
            title="No notifications"
            description="You are all caught up."
          />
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
    gap: s(2),
    marginBottom: s(3),
  },
  title: {
    fontSize: s(6),
    lineHeight: s(6) * 1.2,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.textPrimary,
    fontFamily: 'Inter-Bold',
  },
  subtitle: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '400',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Regular',
  },
  markAll: {
    alignSelf: 'flex-start',
    paddingHorizontal: s(3),
    paddingVertical: s(2),
    borderRadius: s(2),
    backgroundColor: colors.primaryLight,
  },
  markAllText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    color: colors.primary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
  card: {
    padding: s(3),
    borderRadius: s(3),
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    gap: s(2),
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(2),
  },
  cardTitle: {
    fontSize: s(4),
    lineHeight: s(4) * 1.4,
    fontWeight: '600',
    color: colors.textPrimary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
  cardTime: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Medium',
  },
  cardMessage: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '400',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Regular',
  },
  cardActions: {
    flexDirection: 'row',
    gap: s(2),
  },
  action: {
    paddingHorizontal: s(2),
    paddingVertical: s(1),
    borderRadius: s(2),
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  actionText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    color: colors.primary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
  separator: {
    height: s(2),
  },
});
