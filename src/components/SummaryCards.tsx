
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import {
  ArrowDownLeft,
  ArrowUpRight,
} from 'lucide-react-native';

import colors from '../theme/color';

type SummaryCardProps = {
  title: string;
  amount: string;
  icon: React.ReactNode;
  color: string;
};

function SummaryCard({ title, amount, icon, color }: SummaryCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.label}>{title}</Text>

        <View style={[styles.iconBox, { borderColor: color + '40' }]}>
          {icon}
        </View>
      </View>

      <Text style={[styles.amount, { color }]}>
        {amount}
      </Text>

      <Text style={styles.subtitle}>This month</Text>
    </View>
  );
}

function SummaryCards() {
  return (
    <View style={styles.container}>
      <SummaryCard
        title="Income"
        amount="+ ₹60,000"
        icon={<ArrowDownLeft size={19} color={colors.income} />}
        color={colors.income}
      />

      <SummaryCard
        title="Expenses"
        amount="- ₹15,000"
        icon={<ArrowUpRight size={19} color={colors.expense} />}
        color={colors.expense}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 18,
    gap: 12,
  },

  card: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  label: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },

  iconBox: {
    width: 30,
    height: 30,
    borderRadius: 10,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  amount: {
    fontSize: 19,
    fontWeight: '700',
    marginTop: 16,
  },

  subtitle: {
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: 6,
  },
});

export default SummaryCards;
