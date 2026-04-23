import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SummaryCard = ({ total, goal }) => {
  const remaining = goal - total;
  const percentage = Math.min((total / goal) * 100, 100);
  const isOver = total > goal;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>🔥 Calorías del día</Text>

      <View style={styles.row}>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{total}</Text>
          <Text style={styles.statLabel}>Consumidas</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{goal}</Text>
          <Text style={styles.statLabel}>Meta</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.stat}>
          <Text style={[styles.statNumber, isOver && styles.overText]}>
            {isOver ? `+${Math.abs(remaining)}` : remaining}
          </Text>
          <Text style={styles.statLabel}>{isOver ? 'Exceso' : 'Restantes'}</Text>
        </View>
      </View>

      <View style={styles.progressBg}>
        <View
          style={[
            styles.progressFill,
            { width: `${percentage}%` },
            isOver && styles.progressOver,
          ]}
        />
      </View>
      <Text style={styles.percentText}>
        {isOver ? '⚠️ Meta superada' : `${Math.round(percentage)}% de tu meta`}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1E1E2E',
    borderRadius: 20,
    padding: 20,
    margin: 16,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  title: {
    color: '#E0E0E0',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 16,
  },
  stat: { alignItems: 'center' },
  statNumber: {
    color: '#FF6B6B',
    fontSize: 26,
    fontWeight: '800',
  },
  statLabel: {
    color: '#888',
    fontSize: 12,
    marginTop: 2,
  },
  overText: { color: '#FF4444' },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: '#333',
  },
  progressBg: {
    height: 10,
    backgroundColor: '#333',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF6B6B',
    borderRadius: 10,
  },
  progressOver: { backgroundColor: '#FF4444' },
  percentText: {
    color: '#888',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
  },
});

export default SummaryCard;