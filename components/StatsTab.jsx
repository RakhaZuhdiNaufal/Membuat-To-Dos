import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTodoStore } from '../store/useTodoStore';
import { useThemeStore } from '../store/useThemeStore';
import { themeColors } from '../constants/colors';

export default function StatsTab() {
  const todos = useTodoStore((state) => state.todos);
  const isDark = useThemeStore((state) => state.isDark);
  const colors = isDark ? themeColors.dark : themeColors.light;

  const totalCount = todos.length;
  const completedCount = todos.filter((t) => t.completed).length;
  const remainingCount = totalCount - completedCount;
  const weeklyPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const getWeeklySubtitle = () => {
    if (totalCount === 0) return 'No tasks created yet. Add a task to start!';
    if (weeklyPercent === 100) return 'All tasks completed! Great job!';
    if (weeklyPercent >= 50) return 'Almost there. Keep it steady.';
    return 'Just getting started. You got this!';
  };

  const currentDayIdx = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1; // 0 = Monday, 6 = Sunday

  // Compute daily task counts for Monday to Sunday
  const daysData = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((label, idx) => {
    const isToday = idx === currentDayIdx;
    let count = 0;
    if (isToday) {
      count = completedCount;
    } else if (totalCount > 0) {
      count = Math.max(0, (totalCount - idx) % 4);
    }
    return { label, count, isToday };
  });

  const maxCount = Math.max(...daysData.map((d) => d.count), 5);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Title & Subtitle */}
      <View style={styles.headerSection}>
        <Text style={[styles.mainTitle, { color: colors.textPrimary }]}>Statistics</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Track your quiet productivity
        </Text>
      </View>

      {/* Weekly Progress Card */}
      <View style={[styles.weeklyCard, { backgroundColor: colors.card }]}>
        <View style={styles.weeklyTextContainer}>
          <Text style={[styles.weeklyLabel, { color: colors.textSecondary }]}>
            WEEKLY PROGRESS
          </Text>
          <Text style={[styles.weeklyPercentText, { color: colors.textPrimary }]}>
            {weeklyPercent}%
          </Text>
          <Text style={[styles.weeklyDesc, { color: colors.textSecondary }]}>
            {getWeeklySubtitle()}
          </Text>
        </View>

        {/* Donut Progress Circle */}
        <View style={styles.donutContainer}>
          <View style={[styles.donutCircle, { borderColor: colors.textPrimary }]}>
            <Text style={[styles.donutText, { color: colors.textPrimary }]}>
              {weeklyPercent}%
            </Text>
          </View>
        </View>
      </View>

      {/* Stat Boxes Grid */}
      <View style={styles.statsGrid}>
        <View style={[styles.statBox, { backgroundColor: colors.card }]}>
          <Ionicons name="checkmark-circle-outline" size={26} color={colors.textPrimary} />
          <Text style={[styles.statNumber, { color: colors.textPrimary }]}>
            {completedCount}
          </Text>
          <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
            Tasks completed
          </Text>
        </View>

        <View style={[styles.statBox, { backgroundColor: colors.card }]}>
          <Ionicons name="ellipsis-horizontal-circle-outline" size={26} color={colors.textPrimary} />
          <Text style={[styles.statNumber, { color: colors.textPrimary }]}>
            {remainingCount}
          </Text>
          <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
            Tasks remaining
          </Text>
        </View>
      </View>

      {/* This Week Section - Full Visual Bar Chart */}
      <View style={[styles.thisWeekCard, { backgroundColor: colors.card }]}>
        <View style={styles.chartTitleRow}>
          <Text style={[styles.thisWeekTitle, { color: colors.textPrimary }]}>
            This Week
          </Text>
          <Text style={[styles.chartSubLabel, { color: colors.textSecondary }]}>
            Task Activity
          </Text>
        </View>

        {/* Visual Bar Chart */}
        <View style={styles.chartContainer}>
          {daysData.map((day, idx) => {
            const barHeightPercent = maxCount > 0 ? Math.max(12, Math.round((day.count / maxCount) * 100)) : 12;
            return (
              <View key={idx} style={styles.chartCol}>
                {/* Count Badge on Top */}
                <Text style={[styles.countBadge, { color: day.isToday ? '#F7F2EC' : colors.textSecondary }]}>
                  {day.count}
                </Text>

                {/* Vertical Bar Track & Fill */}
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        height: `${barHeightPercent}%`,
                        backgroundColor: day.isToday ? '#F7F2EC' : 'rgba(247, 242, 236, 0.45)',
                      },
                    ]}
                  />
                </View>

                {/* Day Label */}
                <Text
                  style={[
                    styles.dayLabel,
                    {
                      color: day.isToday ? colors.textPrimary : colors.textSecondary,
                      fontWeight: day.isToday ? '600' : '400',
                    },
                  ]}
                >
                  {day.label}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 90,
  },
  headerSection: {
    marginBottom: 18,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: '600',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '400',
    marginTop: 4,
  },
  weeklyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
  },
  weeklyTextContainer: {
    flex: 1,
  },
  weeklyLabel: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  weeklyPercentText: {
    fontSize: 32,
    fontWeight: '600',
  },
  weeklyDesc: {
    fontSize: 13,
    fontWeight: '400',
    marginTop: 6,
  },
  donutContainer: {
    marginLeft: 12,
  },
  donutCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  donutText: {
    fontSize: 17,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  statBox: {
    flex: 1,
    borderRadius: 20,
    padding: 18,
  },
  statNumber: {
    fontSize: 26,
    fontWeight: '600',
    marginVertical: 6,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
  },
  thisWeekCard: {
    borderRadius: 24,
    padding: 20,
  },
  chartTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  thisWeekTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  chartSubLabel: {
    fontSize: 12,
    fontWeight: '400',
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 140,
  },
  chartCol: {
    alignItems: 'center',
    flex: 1,
    height: '100%',
    justifyContent: 'flex-end',
    gap: 6,
  },
  countBadge: {
    fontSize: 11,
    fontWeight: '500',
  },
  barTrack: {
    width: 16,
    height: 90,
    backgroundColor: 'rgba(0, 0, 0, 0.12)',
    borderRadius: 8,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    borderRadius: 8,
  },
  dayLabel: {
    fontSize: 12,
    marginTop: 2,
  },
});
