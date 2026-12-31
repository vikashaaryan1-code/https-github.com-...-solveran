import { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { LUXURY_THEME } from '@/theme';
import {
  FALLBACK_PROPERTIES,
  fetchMobileProperties,
  reserveMobileProperty,
  type MobileProperty,
} from '@/lib/api';
import { StatusBadges } from '@/components/status-badges';

export default function PropertyDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [property, setProperty] = useState<MobileProperty>(
    FALLBACK_PROPERTIES.find((p) => p.id === id) ?? FALLBACK_PROPERTIES[0]
  );
  const [bookingMsg, setBookingMsg] = useState('');

  useEffect(() => {
    fetchMobileProperties().then((list) => {
      const found = list.find((p) => p.id === id);
      if (found) setProperty(found);
    });
  }, [id]);

  const handleBook = async () => {
    const res = await reserveMobileProperty(property);
    setBookingMsg(
      res.synced
        ? `Confirmed & Synced (${res.id})`
        : `Offline Mode: Saved Locally (${res.id}) - Auto-syncs when online`
    );
  };

  const estRent = Math.round(property.priceAmount * 0.0055);
  const grossYield = (((estRent * 12) / property.priceAmount) * 100).toFixed(2);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image source={{ uri: property.bannerUrl }} style={styles.hero} />

      <View style={styles.card}>
        <Text style={styles.meta}>
          {property.locality}, {property.city} ({property.countryCode}) • Reg: {property.reraNumber || 'Pending'}
        </Text>
        <Text style={styles.title}>{property.title}</Text>
        <Text style={styles.price}>
          {property.currency} {property.priceAmount.toLocaleString()}
        </Text>
        <Text style={styles.aiVal}>
          AI Est. Value: {property.currency} {property.aiEstimatedValue.toLocaleString()} • Gross Yield: {grossYield}%
        </Text>

        <StatusBadges
          availability={property.availabilityStatus}
          verification={property.verificationStatus}
          construction={property.constructionStatus}
          ownership={property.ownershipStatus}
        />

        <Pressable onPress={handleBook} style={styles.bookBtn}>
          <Text style={styles.bookBtnText}>Book / Reserve Now (Online & Offline)</Text>
        </Pressable>

        {bookingMsg ? <Text style={styles.success}>{bookingMsg}</Text> : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: LUXURY_THEME.ivory },
  content: { paddingBottom: 32 },
  hero: { width: '100%', height: 260 },
  card: {
    margin: 16,
    backgroundColor: LUXURY_THEME.white,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: LUXURY_THEME.borderGold,
  },
  meta: { fontSize: 11, fontWeight: '700', color: '#B45309' },
  title: { fontSize: 20, fontWeight: '800', color: LUXURY_THEME.obsidian, marginTop: 4 },
  price: { fontSize: 22, fontWeight: '800', color: LUXURY_THEME.navy, marginTop: 8 },
  aiVal: { fontSize: 12, color: LUXURY_THEME.electricBlue, fontWeight: '600', marginTop: 4 },
  bookBtn: {
    marginTop: 18,
    backgroundColor: LUXURY_THEME.gold,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  bookBtnText: { color: LUXURY_THEME.obsidian, fontWeight: '800', fontSize: 13 },
  success: {
    marginTop: 12,
    backgroundColor: '#ECFDF5',
    color: '#065F46',
    padding: 10,
    borderRadius: 10,
    fontSize: 12,
    fontWeight: '700',
  },
});
