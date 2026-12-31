import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { LUXURY_THEME } from '@/theme';
import {
  getMobileSession,
  getOfflineMobileOrders,
  mobileLogin,
  setMobileSession,
  type MobileSession,
} from '@/lib/api';

const QUICK_ROLES = [
  { label: 'Master Admin', email: 'admin@aurelion.global', pass: 'Admin@2027' },
  { label: 'Developer', email: 'developer@aurelion.global', pass: 'Dev@2027' },
  { label: 'Channel Partner', email: 'partner@aurelion.global', pass: 'Partner@2027' },
  { label: 'Broker', email: 'broker@aurelion.global', pass: 'Broker@2027' },
];

export default function AccountScreen() {
  const [session, setSession] = useState<MobileSession | null>(getMobileSession());
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const orders = getOfflineMobileOrders();

  const handleLogin = async () => {
    setError('');
    try {
      const s = await mobileLogin(email, password);
      setSession(s);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed (Check Core API on port 4000)');
    }
  };

  const handleLogout = () => {
    setMobileSession(null);
    setSession(null);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {session ? (
        <View style={styles.card}>
          <Text style={styles.tag}>{session.user.role}</Text>
          <Text style={styles.title}>{session.user.fullName}</Text>
          <Text style={styles.meta}>{session.user.email}</Text>
          <Pressable onPress={handleLogout} style={styles.logoutBtn}>
            <Text style={styles.logoutText}>Logout</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.darkCard}>
          <Text style={styles.darkTitle}>Multi-Role Mobile Login</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Login Email / ID"
            placeholderTextColor="#94A3B8"
            autoCapitalize="none"
            style={styles.input}
          />
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            placeholderTextColor="#94A3B8"
            secureTextEntry
            style={styles.input}
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <Pressable onPress={handleLogin} style={styles.goldBtn}>
            <Text style={styles.goldBtnText}>Sign In</Text>
          </Pressable>

          <View style={styles.quickRow}>
            {QUICK_ROLES.map((r) => (
              <Pressable
                key={r.email}
                onPress={() => {
                  setEmail(r.email);
                  setPassword(r.pass);
                }}
                style={styles.quickChip}
              >
                <Text style={styles.quickText}>{r.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Offline & Synced Orders ({orders.length})</Text>
        {orders.length === 0 ? (
          <Text style={styles.meta}>No orders yet. Book any property online or offline.</Text>
        ) : (
          orders.map((o) => (
            <View key={o.id} style={styles.orderRow}>
              <Text style={styles.orderTitle}>{o.propertyTitle}</Text>
              <Text style={styles.meta}>
                {o.currency} {o.amount.toLocaleString()} • {o.status}
              </Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: LUXURY_THEME.ivory },
  content: { padding: 16, gap: 16 },
  darkCard: {
    backgroundColor: LUXURY_THEME.obsidian,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: LUXURY_THEME.borderGold,
  },
  darkTitle: { color: LUXURY_THEME.gold, fontSize: 18, fontWeight: '800', marginBottom: 8 },
  input: {
    marginTop: 10,
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: LUXURY_THEME.white,
    fontSize: 13,
  },
  goldBtn: {
    marginTop: 14,
    backgroundColor: LUXURY_THEME.gold,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  goldBtnText: { color: LUXURY_THEME.obsidian, fontWeight: '800', fontSize: 13 },
  quickRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  quickChip: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  quickText: { color: LUXURY_THEME.goldSoft, fontSize: 11, fontWeight: '700' },
  error: { color: '#FCA5A5', fontSize: 12, marginTop: 8 },
  card: {
    backgroundColor: LUXURY_THEME.white,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  tag: { color: '#B45309', fontSize: 11, fontWeight: '800' },
  title: { fontSize: 18, fontWeight: '800', color: LUXURY_THEME.obsidian, marginTop: 4 },
  meta: { fontSize: 12, color: '#64748B', marginTop: 4 },
  logoutBtn: {
    marginTop: 12,
    backgroundColor: '#DC2626',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  logoutText: { color: LUXURY_THEME.white, fontWeight: '700', fontSize: 12 },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: LUXURY_THEME.obsidian, marginBottom: 6 },
  orderRow: { borderTopWidth: 1, borderTopColor: '#F1F5F9', paddingTop: 8, marginTop: 8 },
  orderTitle: { fontSize: 13, fontWeight: '700', color: LUXURY_THEME.obsidian },
});
