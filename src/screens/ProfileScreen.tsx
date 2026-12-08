
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  UserRound,
  Settings,
  ShieldCheck,
  CircleHelp,
  ChevronRight,
} from 'lucide-react-native';
import colors from '../theme/color';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Profile</Text>
      <Text style={styles.subtitle}>Manage your account</Text>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <UserRound size={30} color={colors.primary} />
        </View>

        <View>
          <Text style={styles.name}>Your Name</Text>
          <Text style={styles.email}>your.email@example.com</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Preferences</Text>

      <ProfileOption
        icon={<Settings size={20} color={colors.primary} />}
        title="Settings"
      />

      <ProfileOption
        icon={<ShieldCheck size={20} color={colors.primary} />}
        title="Privacy & Security"
      />

      <ProfileOption
        icon={<CircleHelp size={20} color={colors.primary} />}
        title="Help & Support"
      />
    </View>
  );
}

function ProfileOption({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <View style={styles.option}>
      <View style={styles.optionLeft}>
        {icon}
        <Text style={styles.optionText}>{title}</Text>
      </View>
      <ChevronRight size={19} color={colors.textSecondary} />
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
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 30,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  name: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
  },
  email: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 5,
  },
  sectionTitle: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    padding: 17,
    borderRadius: 14,
    marginBottom: 10,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionText: {
    color: colors.text,
    fontSize: 14,
    marginLeft: 13,
  },
});
