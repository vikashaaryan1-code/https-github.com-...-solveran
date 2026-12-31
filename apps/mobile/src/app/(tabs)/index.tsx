import { useEffect, useMemo, useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { LUXURY_THEME } from '@/theme';
import { FALLBACK_PROPERTIES, fetchMobileProperties, type MobileProperty } from '@/lib/api';
import { StatusBadges } from '@/components/status-badges';

const COUNTRIES = ['ALL', 'AE', 'IN', 'GB', 'US'] as const;

export default function MarketplaceScreen() {
  const [properties, setProperties] = useState<MobileProperty[]>(FALLBACK_PROPERTIES);
  const [country, setCountry] = useState<string>('ALL');
  const [readyOnly, setReadyOnly] = useState(false);

  useEffect(() => {
    fetchMobileProperties().then(setProperties);
  }, []);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (country !== 'ALL' && p.countryCode !== country) return false;
      if (readyOnly && p.constructionStatus !== 'READY_TO_MOVE') return false;
      return true;
    });
  }, [properties, country, readyOnly]);

  return (
    <View style={styles.container}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <View style={styles.launchCard}>
              <Text style={styles.launchTag}>GRAND GLOBAL LAUNCH • 1 JAN 2027</Text>
              <Text style={styles.launchTitle}>AURELION Private Estates</Text>
              <Text style={styles.launchSub}>
                Verified RERA / DLD properties, 4D Glass Twins & Offline-Ready Booking.
              </Text>
            </View>

            <View style={styles.filterRow}>
              {COUNTRIES.map((c) => (
                <Pressable
                  key={c}
                  onPress={() => setCountry(c)}
                  style={[styles.chip, country === c && styles.chipActive]}
                >
                  <Text style={[styles.chipText, country === c && styles.chipTextActive]}>{c}</Text>
                </Pressable>
              ))}
              <Pressable
                onPress={() => setReadyOnly((v) => !v)}
                style={[styles.chip, readyOnly && styles.chipReady]}
              >
                <Text style={[styles.chipText, readyOnly && styles.chipReadyText]}>Ready to Move</Text>
              </Pressable>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <Link href={`/property/${item.id}`} asChild>
            <Pressable style={styles.card}>
              <Image source={{ uri: item.bannerUrl }} style={styles.cardImage} />
              <View style={styles.cardBody}>
                <Text style={styles.cardMeta}>
                  {item.countryCode} • {item.city} • {item.reraNumber || item.developerName}
                </Text>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardPrice}>
                  {item.currency} {item.priceAmount.toLocaleString()}
                </Text>
                <StatusBadges
                  availability={item.availabilityStatus}
                  verification={item.verificationStatus}
                  construction={item.constructionStatus}
                  ownership={item.ownershipStatus}
                />
              </View>
            </Pressable>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: LUXURY_THEME.ivory },
  listContent: { padding: 16, gap: 16 },
  headerBlock: { gap: 12, marginBottom: 4 },
  launchCard: {
    backgroundColor: LUXURY_THEME.obsidian,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: LUXURY_THEME.borderGold,
  },
  launchTag: { color: LUXURY_THEME.gold, fontSize: 10, fontWeight: '800', letterSpacing: 1.5 },
  launchTitle: { color: LUXURY_THEME.white, fontSize: 24, fontWeight: '700', marginTop: 4 },
  launchSub: { color: '#CBD5E1', fontSize: 12, marginTop: 4, lineHeight: 18 },
  filterRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: LUXURY_THEME.white,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  chipActive: { backgroundColor: LUXURY_THEME.obsidian, borderColor: LUXURY_THEME.gold },
  chipText: { fontSize: 11, fontWeight: '700', color: LUXURY_THEME.navy },
  chipTextActive: { color: LUXURY_THEME.gold },
  chipReady: { backgroundColor: '#059669', borderColor: '#059669' },
  chipReadyText: { color: LUXURY_THEME.white },
  card: {
    backgroundColor: LUXURY_THEME.white,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: LUXURY_THEME.borderGold,
  },
  cardImage: { width: '100%', height: 190 },
  cardBody: { padding: 14 },
  cardMeta: { fontSize: 11, fontWeight: '700', color: '#B45309' },
  cardTitle: { fontSize: 16, fontWeight: '700', color: LUXURY_THEME.obsidian, marginTop: 4 },
  cardPrice: { fontSize: 18, fontWeight: '800', color: LUXURY_THEME.navy, marginTop: 4 },
});
