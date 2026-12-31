import { StyleSheet, Text, View } from 'react-native';
import { LUXURY_THEME } from '@/theme';

export function StatusBadges({
  availability,
  verification,
  construction,
  ownership,
}: {
  availability: string;
  verification: string;
  construction: string;
  ownership: string;
}) {
  return (
    <View style={styles.grid}>
      <View style={[styles.pill, styles.pillGreen]}>
        <Text style={styles.pillGreenText}>{availability.replace(/_/g, ' ')}</Text>
      </View>
      <View style={[styles.pill, styles.pillGold]}>
        <Text style={styles.pillGoldText}>{verification.replace(/_/g, ' ')}</Text>
      </View>
      <View style={[styles.pill, styles.pillNeutral]}>
        <Text style={styles.pillNeutralText}>{construction.replace(/_/g, ' ')}</Text>
      </View>
      <View style={[styles.pill, styles.pillNeutral]}>
        <Text style={styles.pillNeutralText}>{ownership.replace(/_/g, ' ')}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  pill: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
  },
  pillGreen: {
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    borderColor: 'rgba(16, 185, 129, 0.35)',
  },
  pillGreenText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#047857',
  },
  pillGold: {
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    borderColor: 'rgba(212, 175, 55, 0.45)',
  },
  pillGoldText: {
    fontSize: 10,
    fontWeight: '700',
    color: LUXURY_THEME.obsidian,
  },
  pillNeutral: {
    backgroundColor: '#F1F5F9',
    borderColor: '#E2E8F0',
  },
  pillNeutralText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#334155',
  },
});
