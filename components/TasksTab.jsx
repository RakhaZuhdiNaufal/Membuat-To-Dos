import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { useTodoStore } from '../store/useTodoStore';
import { useThemeStore } from '../store/useThemeStore';
import { themeColors } from '../constants/colors';
import TodoItem from './TodoItem';
import EmptyState from './EmptyState';

export default function TasksTab({ onAddPress, onEditItem, onDeleteItem, onSelectTask }) {
  const todos = useTodoStore((state) => state.todos);
  const selectedCategory = useTodoStore((state) => state.selectedCategory);
  const setSelectedCategory = useTodoStore((state) => state.setSelectedCategory);
  const searchQuery = useTodoStore((state) => state.searchQuery);

  const isDark = useThemeStore((state) => state.isDark);
  const colors = isDark ? themeColors.dark : themeColors.light;

  const categories = ['All Tasks', 'Work', 'Personal', 'Urgent'];

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.title.toLowerCase().includes(searchQuery.toLowerCase().trim());
    if (!matchesSearch) return false;

    if (selectedCategory === 'Work') return todo.category === 'Work';
    if (selectedCategory === 'Personal') return todo.category === 'Personal';
    if (selectedCategory === 'Urgent') return todo.priority === 'High';
    return true; // 'All Tasks'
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
            {/* Category Filter Chips */}
            <View style={styles.chipsRow}>
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    activeOpacity={0.75}
                    onPress={() => setSelectedCategory(cat)}
                    style={[
                      styles.chip,
                      {
                        backgroundColor: isActive
                          ? (isDark ? colors.cardElevated : '#FFF9F3')
                          : 'transparent',
                        borderColor: isActive ? 'transparent' : colors.cardElevated,
                        borderWidth: isActive ? 0 : 1,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        {
                          color: isActive
                            ? (isDark ? colors.cardElevatedText : '#3D342B')
                            : colors.textPrimary,
                          fontWeight: isActive ? '700' : '500',
                        },
                      ]}
                    >
                      {cat}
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
        ListEmptyComponent={
          <EmptyState type="all" />
        }
      />
    </View>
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
    marginBottom: 16,
  },
  chipsRow: {
    flexDirection: 'row',
    gap: 8,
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
});
