import React, { useMemo, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { pricingPlans } from '../data/mockData';
import TogglePill from '../components/TogglePill';
import PrimaryButton from '../components/PrimaryButton';

const billingOptions = ['Monthly', 'Yearly'];

export default function PricingScreen() {
  const [billing, setBilling] = useState(billingOptions[0]);
  const [selectedPlan, setSelectedPlan] = useState(pricingPlans[1].id);
  const [confirmation, setConfirmation] = useState('');

  const currentPlan = useMemo(() => pricingPlans.find((item) => item.id === selectedPlan), [selectedPlan]);

  const savings = useMemo(() => {
    if (!currentPlan) return 0;
    return currentPlan.priceMonthly * 12 - currentPlan.priceYearly;
  }, [currentPlan]);

  const handleConfirm = () => {
    if (currentPlan) {
      setConfirmation(`${currentPlan.name} plan confirmed.`);
    }
  };

  return (
    <SafeAreaView style={[styles.safe, Platform.OS === 'web' && styles.safeWeb]}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Pricing</Text>
        <TogglePill options={billingOptions} value={billing} onChange={setBilling} />
        <View style={styles.planStack}>
          {pricingPlans.map((plan) => {
            const active = plan.id === selectedPlan;
            const price = billing === 'Monthly' ? plan.priceMonthly : plan.priceYearly / 12;
            return (
              <Pressable
                key={plan.id}
                onPress={() => setSelectedPlan(plan.id)}
                android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
                style={({ pressed }) => [styles.planCard, active && styles.planCardActive, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
              >
                <View style={styles.planHeader}>
                  <Text style={styles.planName}>{plan.name}</Text>
                  {plan.highlight ? <Text style={styles.planBadge}>Popular</Text> : null}
                </View>
                <Text style={styles.planPrice}>${price.toFixed(0)} / mo</Text>
                <View style={styles.featureList}>
                  {plan.features.map((feature) => (
                    <Text key={feature} style={styles.featureText}>• {feature}</Text>
                  ))}
                </View>
              </Pressable>
            );
          })}
        </View>
        <View style={styles.savingsCard}>
          <Text style={styles.savingsTitle}>Annual savings</Text>
          <Text style={styles.savingsValue}>Save ${savings} when billed yearly.</Text>
        </View>
        {confirmation ? <Text style={styles.confirmation}>{confirmation}</Text> : null}
        <PrimaryButton label="Confirm plan" onPress={handleConfirm} />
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
  title: {
    fontSize: s(6),
    lineHeight: s(6) * 1.2,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.textPrimary,
    fontFamily: 'Inter-Bold',
  },
  planStack: {
    gap: s(2),
  },
  planCard: {
    padding: s(3),
    borderRadius: s(3),
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  planCardActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  planName: {
    fontSize: s(4),
    lineHeight: s(4) * 1.2,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    fontFamily: 'Inter-Bold',
  },
  planBadge: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: colors.textInverse,
    backgroundColor: colors.primary,
    paddingHorizontal: s(2),
    paddingVertical: s(1),
    borderRadius: s(2),
    fontFamily: 'Inter-Bold',
  },
  planPrice: {
    fontSize: s(5),
    lineHeight: s(5) * 1.2,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    fontFamily: 'Inter-Bold',
    marginTop: s(2),
  },
  featureList: {
    marginTop: s(2),
    gap: s(1),
  },
  featureText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Medium',
  },
  savingsCard: {
    padding: s(3),
    borderRadius: s(3),
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  savingsTitle: {
    fontSize: s(4),
    lineHeight: s(4) * 1.4,
    fontWeight: '600',
    color: colors.textPrimary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
  savingsValue: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Medium',
    marginTop: s(1),
  },
  confirmation: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    color: colors.success,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
    textAlign: 'center',
  },
});
