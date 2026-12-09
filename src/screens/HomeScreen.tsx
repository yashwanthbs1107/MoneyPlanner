
import React,{useState,useEffect} from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getTransactions } from '../services/api';
import colors from '../theme/color';
import BalanceCard from '../components/BalanceCard';
import SummaryCards from '../components/SummaryCards';
import RecentTransactions from '../components/RecentTransactions';

type TransactionProp={
  id:number;
  title:string;
  amount:number;
  category:string;
  transaction_type: 'income' | 'expense';
  user_id:number;
};

function HomeScreen() {
  const [transactions,setTranscations]=useState<TransactionProp[]>([])// initialize empty array use state

  useEffect(()=>{
    const fetchData=async()=>{
      const result= await getTransactions(1);
      console.log(result);
      setTranscations(result.data);
    };
    fetchData();
  },[])
  
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>MoneyPlanner</Text>
            <Text style={styles.date}>DECEMBER 2026</Text>
          </View>

          <View style={styles.profile}>
            <Text style={styles.profileText}>Y</Text>
          </View>
        </View>

        <BalanceCard />
        <SummaryCards />
       <RecentTransactions transactions={transactions} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 28,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '700',
  },
  date: {
    color: colors.textSecondary,
    fontSize: 11,
    letterSpacing: 1.5,
    marginTop: 5,
  },
  profile: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileText: {
    color: colors.primary,
    fontSize: 17,
    fontWeight: '700',
  },
});

export default HomeScreen;
