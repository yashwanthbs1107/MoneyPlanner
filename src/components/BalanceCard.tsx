
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import colors from '../theme/color';


function BalanceCard() {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.label}>TOTAL BALANCE</Text>

        <View style={styles.iconBox}>
          <Text style={styles.icon}>↗</Text>
        </View>
      </View>

      <Text style={styles.amount}>₹45,000.00</Text>

      <View style={styles.bottomRow}>
        <View>
          <Text style={styles.subtitle}>Available balance</Text>
          <Text style={styles.status}>Looking good!</Text>
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>+12.5%</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.primaryDark,
    marginHorizontal: 20,
    marginTop: 20,
    padding: 22,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#24634F',
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  label: {
    color: '#A7CFC0',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.5,
  },

  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: '#205441',
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    color: '#34D399',
    fontSize: 22,
  },

  amount: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '800',
    marginTop: 16,
    letterSpacing: 0.5,
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 22,
  },

  subtitle: {
    color: '#A7CFC0',
    fontSize: 12,
  },

  status: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 5,
  },

  badge: {
    backgroundColor: '#205441',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },

  badgeText: {
    color: '#34D399',
    fontSize: 12,
    fontWeight: '700',
  },
});

export default BalanceCard;
