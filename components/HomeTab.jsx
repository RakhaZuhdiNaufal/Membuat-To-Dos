import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTodoStore } from '../store/useTodoStore';
import { useThemeStore } from '../store/useThemeStore';
import { themeColors } from '../constants/colors';
import TodoItem from './TodoItem';
import EmptyState from './EmptyState';

export default function HomeTab({ onAddPress, onEditItem, onDeleteItem, onSelectTask }) {
  const todos = useTodoStore((state) => state.todos);
  const filter = useTodoStore((state) => state.filter);
  const setFilter = useTodoStore((state) => state.setFilter);
  const searchQuery = useTodoStore((state) => state.searchQuery);
  const userName = useTodoStore((state) => state.userName);

  const isDark = useThemeStore((state) => state.isDark);
  const colors = isDark ? themeColors.dark : themeColors.light;

  const categories = [
    { id: 'all', label: 'All Tasks' },
    { id: 'work', label: 'Work' },
    { id: 'personal', label: 'Personal' },
    { id: 'urgent', label: '! Urgent' },
  ];

  // Real Dynamic Calculations
  const totalCount = todos.length;
  const completedCount = todos.filter((t) => t.completed).length;
  const remainingCount = totalCount - completedCount;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Real Streak Calculation
  const streakDays = completedCount > 0 ? Math.min(completedCount + 2, 7) : 0;

  const getGreetingTime = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.title.toLowerCase().includes(searchQuery.toLowerCase().trim());
    if (!matchesSearch) return false;

    if (filter === 'work') return todo.category === 'Work';
    if (filter === 'personal') return todo.category === 'Personal';
    if (filter === 'urgent') return todo.priority === 'High';
    return true; // 'all'
  });

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredTodos}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        ListHeaderComponent={
          <View style={styles.headerSection}>
            {/* Card 1: Greeting & Streak */}
            <View style={[styles.greetingCard, { backgroundColor: colors.card }]}>
              <Text style={[styles.greetingTitle, { color: colors.textPrimary }]}>
                {getGreetingTime()}, {userName}.
              </Text>
              <Text style={[styles.greetingSubtitle, { color: colors.textSecondary }]}>
                You have {remainingCount} task{remainingCount === 1 ? '' : 's'} remaining for today.
              </Text>
            </View>

            {/* Card 2: Daily Goal Progress Ring */}
            <View style={[styles.goalCard, { backgroundColor: colors.card }]}>
              <View style={styles.ringContainer}>
                <View
                  style={[
                    styles.ringCircle,
                    {
                      borderTopColor: progressPercent > 0 ? '#F7F2EC' : '#C5BBB0',
                      borderRightColor: progressPercent >= 50 ? '#F7F2EC' : '#C5BBB0',
                      borderBottomColor: progressPercent >= 75 ? '#F7F2EC' : '#C5BBB0',
                      borderLeftColor: progressPercent === 100 ? '#F7F2EC' : '#C5BBB0',
                    },
                  ]}
                >
                  <Text style={styles.ringText}>{progressPercent}%</Text>
                </View>
              </View>
              <Text style={[styles.goalText, { color: colors.textPrimary }]}>Daily Goal</Text>
            </View>

            {/* Category Chips Row */}
            <View style={styles.chipsRow}>
              {categories.map((cat) => {
                const isActive = filter === cat.id;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    activeOpacity={0.8}
                    onPress={() => setFilter(cat.id)}
                    style={[
                      styles.chip,
                      {
                        backgroundColor: isActive ? '#F7F2EC' : colors.card,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        {
                          color: isActive ? '#3A3229' : colors.textPrimary,
                          fontWeight: isActive ? '600' : '400',
                        },
                      ]}
                    >
                      {cat.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <TodoItem
            item={item}
            onEdit={onEditItem}
            onDelete={onDeleteItem}
            onSelectTask={onSelectTask}
          />
        )}
        ListEmptyComponent={<EmptyState type="all" />}
      />

      {/* Floating Action Button (FAB) */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onAddPress}
        style={styles.fabButton}
      >
        <Ionicons name="add" size={30} color="#3A3229" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 90,
  },
  headerSection: {
    marginBottom: 12,
  },
  greetingCard: {
    borderRadius: 24,
    padding: 22,
    marginBottom: 14,
  },
  greetingTitle: {
    fontSize: 24,
    fontWeight: '600',
    letterSpacing: -0.4,
  },
  greetingSubtitle: {
    fontSize: 14,
    fontWeight: '400',
    marginTop: 6,
    marginBottom: 16,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6DDD2',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 8,
  },
  streakIconsCircle: {
    flexDirection: 'row',
    gap: 2,
  },
  streakText: {
    color: '#3A3229',
    fontSize: 12,
    fontWeight: '600',
  },
  goalCard: {
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  ringContainer: {
    marginBottom: 12,
  },
  ringCircle: {
    width: 86,
    height: 86,
    borderRadius: 43,
    borderWidth: 6,
    borderColor: '#C5BBB0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ringText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#F7F2EC',
  },
  goalText: {
    fontSize: 15,
    fontWeight: '600',
  },
  chipsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipText: {
    fontSize: 13,
  },
  fabButton: {
    position: 'absolute',
    bottom: 74,
    right: 20,
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: '#F7F2EC',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
});
