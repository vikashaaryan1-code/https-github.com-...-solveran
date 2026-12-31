import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { LUXURY_THEME } from '@/theme';
import { getMobileSession, type MobileSession } from '@/lib/api';

export default function PortalsScreen() {
  const [session, setSession] = useState<MobileSession | null>(null);

  useFocusEffect(
    useCallback(() => {
      setSession(getMobileSession());
    }, [])
  );

  if (!session) {
    return (
      <View style={styles.emptyWrap}>
        <View style={styles.lockCard}>
          <Text style={styles.lockTitle}>Role-Isolated Mobile Portals</Text>
          <Text style={styles.lockSub}>
            Sign in from the Account tab using your Master Admin, Developer, Channel Partner, Broker, or Franchise ID to view your private dashboard.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.heroCard}>
        <Text style={styles.roleTag}>{session.user.role}</Text>
        <Text style={styles.name}>{session.user.fullName}</Text>
        <Text style={styles.territory}>
          Territory: {session.user.territory} • Commission Rate: {session.user.commissionPct}%
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Isolated Workspace Active</Text>
        <Text style={styles.infoBody}>
          Your data, approvals, sub-brokers, and commission splits are strictly scoped to your account ({session.user.email}). No other role can view or review your workspace.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: LUXURY_THEME.ivory },
  content: { padding: 16, gap: 14 },
  emptyWrap: { flex: 1, backgroundColor: LUXURY_THEME.ivory, justifyContent: 'center', padding: 20 },
  lockCard: {
    backgroundColor: LUXURY_THEME.obsidian,
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: LUXURY_THEME.borderGold,
  },
  lockTitle: { color: LUXURY_THEME.gold, fontSize: 18, fontWeight: '800' },
  lockSub: { color: '#CBD5E1', fontSize: 13, marginTop: 8, lineHeight: 20 },
  heroCard: {
    backgroundColor: LUXURY_THEME.obsidian,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: LUXURY_THEME.borderGold,
  },
  roleTag: { color: LUXURY_THEME.gold, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  name: { color: LUXURY_THEME.white, fontSize: 20, fontWeight: '800', marginTop: 4 },
  territory: { color: '#CBD5E1', fontSize: 12, marginTop: 4 },
  infoCard: {
    backgroundColor: LUXURY_THEME.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  infoTitle: { fontSize: 15, fontWeight: '800', color: LUXURY_THEME.obsidian },
  infoBody: { fontSize: 12, color: '#475569', marginTop: 6, lineHeight: 18 },
});
