
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ChartNoAxesCombined, TrendingUp } from 'lucide-react-native';
import colors from '../theme/color';

export default function AnalyticsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Analytics</Text>
      <Text style={styles.subtitle}>Your financial overview</Text>

      <View style={styles.card}>
        <View style={styles.iconBox}>
          <ChartNoAxesCombined size={24} color={colors.primary} />
        </View>

        <Text style={styles.cardTitle}>Monthly Overview</Text>
        <Text style={styles.amount}>₹45,000</Text>
        <Text style={styles.description}>Total spending and income insights will appear here.</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <TrendingUp size={20} color={colors.income} />
          <Text style={styles.cardTitle}>Spending Trends</Text>
        </View>
        <Text style={styles.description}>
          Track your monthly spending patterns and identify where your money goes.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  heading: {
    color: colors.text,
    fontSize: 26,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.textSecondary,
    marginTop: 6,
    marginBottom: 24,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.primaryDark,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  amount: {
    color: colors.primary,
    fontSize: 28,
    fontWeight: '700',
    marginTop: 12,
  },
  description: {
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
