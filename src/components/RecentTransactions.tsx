
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native';
import colors from '../theme/color';

import {
  BriefcaseBusiness,
  ShoppingBag,
  Utensils,
  Laptop,
} from 'lucide-react-native';

type Transaction = {
  id: string;
  title: string;
  category: string;
  date: string;
  amount: number;
  type: 'income' | 'expense';
  icon: React.ComponentType<any>;
}; 

const transactions: Transaction[] = [
  {
    id: '1',
    title: 'Salary',
    category: 'Income',
    date: 'Today',
    amount: 50000,
    type: 'income',
    icon: BriefcaseBusiness,
  },
  {
    id: '2',
    title: 'Shopping',
    category: 'Shopping',
    date: 'Yesterday',
    amount: 2500,
    type: 'expense',
    icon: ShoppingBag,
  },
  {
    id: '3',
    title: 'Food & Drinks',
    category: 'Food',
    date: 'Yesterday',
    amount: 500,
    type: 'expense',
    icon: Utensils,
  },
  {
    id: '4',
    title: 'Freelance',
    category: 'Income',
    date: 'Dec 5',
    amount: 8000,
    type: 'income',
    icon: Laptop,
  },
];

function RecentTransactions() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Recent Transactions</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>

      <FlatList
        data={transactions}
        scrollEnabled={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const isIncome = item.type === 'income';
            const Icon = item.icon;
          return (
            <View style={styles.transaction}>
              <View style={styles.iconBox}>
  <Icon size={20} color={colors.textSecondary} />
</View>

              <View style={styles.details}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.subtitle}>
                  {item.category} · {item.date}
                </Text>
              </View>

              <Text
                style={[
                  styles.amount,
                  {
                    color: isIncome
                      ? colors.income
                      : colors.expense,
                  },
                ]}
              >
                {isIncome ? '+' : '-'} ₹{item.amount.toLocaleString('en-IN')}
              </Text>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginTop: 28,
    marginBottom: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  heading: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },

  seeAll: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },

  transaction: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    fontSize: 20,
  },

  details: {
    flex: 1,
    marginLeft: 12,
  },

  title: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },

  subtitle: {
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: 5,
  },

  amount: {
    fontSize: 13,
    fontWeight: '700',
  },
});

export default RecentTransactions;
