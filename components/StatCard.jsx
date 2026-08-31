import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTodoStore } from '../store/useTodoStore';
import { useThemeStore } from '../store/useThemeStore';
import { themeColors } from '../constants/colors';

export default function StatCard() {
  const todos = useTodoStore((state) => state.todos);
  const isDark = useThemeStore((state) => state.isDark);
  const colors = isDark ? themeColors.dark : themeColors.light;

  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const remaining = total - completed;
  const progressPercent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
      {/* Cards Row */}
      <View style={styles.statsRow}>
        <View style={[styles.statBox, { backgroundColor: colors.background }]}>
          <View style={styles.statHeader}>
            <Ionicons name="list" size={16} color={colors.textSecondary} />
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>TOTAL</Text>
          </View>
          <Text style={[styles.statNumber, { color: colors.textPrimary }]}>{total}</Text>
        </View>

        <View style={[styles.statBox, { backgroundColor: colors.background }]}>
          <View style={styles.statHeader}>
            <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>REMAINING</Text>
          </View>
          <Text style={[styles.statNumber, { color: colors.textPrimary }]}>{remaining}</Text>
        </View>

        <View style={[styles.statBox, { backgroundColor: colors.background }]}>
          <View style={styles.statHeader}>
            <Ionicons name="checkmark-done" size={16} color={colors.textSecondary} />
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>DONE</Text>
          </View>
          <Text style={[styles.statNumber, { color: colors.textPrimary }]}>{completed}</Text>
        </View>
      </View>

      {/* Progress Section */}
      <View style={styles.progressContainer}>
        <View style={styles.progressHeader}>
          <Text style={[styles.progressTitle, { color: colors.textPrimary }]}>Progress</Text>
          <Text style={[styles.progressPercentage, { color: colors.accent }]}>
            {progressPercent}%
          </Text>
        </View>
        <View style={[styles.track, { backgroundColor: colors.progressTrack }]}>
          <View
            style={[
              styles.fill,
              {
                width: `${progressPercent}%`,
                backgroundColor: colors.progressFill,
              },
            ]}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    borderWidth: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 16,
  },
  statBox: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '800',
  },
  progressContainer: {
    gap: 8,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressTitle: {
    fontSize: 13,
    fontWeight: '600',
  },
  progressPercentage: {
    fontSize: 13,
    fontWeight: '700',
  },
  track: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    width: '100%',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
  },
});
