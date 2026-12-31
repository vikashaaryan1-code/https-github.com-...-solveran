import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Link } from 'expo-router';
import { LUXURY_THEME } from '@/theme';
import { FALLBACK_PROPERTIES, type MobileProperty } from '@/lib/api';

export default function AiSearchScreen() {
  const [query, setQuery] = useState('Dubai villa with pool');
  const [matches, setMatches] = useState<MobileProperty[]>(FALLBACK_PROPERTIES);

  const runSearch = () => {
    const q = query.trim().toLowerCase();
    if (!q) {
      setMatches(FALLBACK_PROPERTIES);
      return;
    }
    const tokens = q.split(/\s+/).filter((t) => t.length > 2);
    setMatches(
      FALLBACK_PROPERTIES.filter((p) => {
        const hay = `${p.title} ${p.city} ${p.countryCode} ${p.category}`.toLowerCase();
        return tokens.some((tok) => hay.includes(tok));
      })
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.box}>
        <Text style={styles.heading}>Autonomous AI Property Concierge</Text>
        <Text style={styles.sub}>
          Ask in natural language across Dubai, Mumbai, London & Miami.
        </Text>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="e.g., Mumbai sea-view penthouse"
          placeholderTextColor="#94A3B8"
          style={styles.input}
        />
        <Pressable onPress={runSearch} style={styles.btn}>
          <Text style={styles.btnText}>Ask AI Workforce</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>AI Matched Estates ({matches.length})</Text>
      {matches.map((m) => (
        <Link key={m.id} href={`/property/${m.id}`} asChild>
          <Pressable style={styles.resultCard}>
            <Text style={styles.resultCity}>{m.city}, {m.countryCode}</Text>
            <Text style={styles.resultTitle}>{m.title}</Text>
            <Text style={styles.resultPrice}>
              {m.currency} {m.priceAmount.toLocaleString()}
            </Text>
          </Pressable>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: LUXURY_THEME.ivory },
  content: { padding: 16, gap: 12 },
  box: {
    backgroundColor: LUXURY_THEME.obsidian,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: LUXURY_THEME.borderGold,
  },
  heading: { color: LUXURY_THEME.gold, fontSize: 18, fontWeight: '800' },
  sub: { color: '#CBD5E1', fontSize: 12, marginTop: 4 },
  input: {
    marginTop: 12,
    backgroundColor: LUXURY_THEME.white,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 13,
    color: LUXURY_THEME.obsidian,
  },
  btn: {
    marginTop: 10,
    backgroundColor: LUXURY_THEME.gold,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  btnText: { color: LUXURY_THEME.obsidian, fontWeight: '800', fontSize: 13 },
  sectionTitle: { fontSize: 14, fontWeight: '800', color: LUXURY_THEME.obsidian, marginTop: 8 },
  resultCard: {
    backgroundColor: LUXURY_THEME.white,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  resultCity: { fontSize: 11, fontWeight: '700', color: '#B45309' },
  resultTitle: { fontSize: 15, fontWeight: '700', color: LUXURY_THEME.obsidian, marginTop: 2 },
  resultPrice: { fontSize: 15, fontWeight: '800', color: LUXURY_THEME.electricBlue, marginTop: 4 },
});
