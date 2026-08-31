import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTodoStore } from '../store/useTodoStore';
import { useThemeStore } from '../store/useThemeStore';
import { themeColors } from '../constants/colors';

export default function TodoItem({ item, onEdit, onDelete, onSelectTask }) {
  const toggleTodo = useTodoStore((state) => state.toggleTodo);
  const isDark = useThemeStore((state) => state.isDark);
  const colors = isDark ? themeColors.dark : themeColors.light;

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleToggle = (e) => {
    if (e && e.stopPropagation) e.stopPropagation();

    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.96, duration: 80, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 120, useNativeDriver: true }),
    ]).start();

    toggleTodo(item.id);
  };

  const getTimeString = () => {
    if (item.time) return `${item.date || 'Today'}, ${item.time}`;
    if (item.createdAt) {
      try {
        const date = new Date(item.createdAt);
        const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        return `Today, ${timeStr}`;
      } catch {
        return item.createdAt;
      }
    }
    return 'Today, 10:00 AM';
  };

  const isHighPriority = item.priority === 'High';

  return (
    <Animated.View
      style={[
        styles.cardContainer,
        {
          opacity: item.completed ? 0.75 : fadeAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        {/* Priority Left Accent Line */}
        {isHighPriority && <View style={styles.accentStripe} />}

        <View style={styles.cardInnerRow}>
          {/* Checkbox Button */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleToggle}
            style={styles.checkboxContainer}
          >
            <Ionicons
              name={item.completed ? 'checkmark-circle' : 'ellipse-outline'}
              size={26}
              color={colors.textPrimary}
            />
          </TouchableOpacity>

          {/* Content Container */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => onSelectTask && onSelectTask(item)}
            style={styles.textContainer}
          >
            <Text
              style={[
                styles.title,
                {
                  color: colors.textPrimary,
                  textDecorationLine: item.completed ? 'line-through' : 'none',
                },
              ]}
              numberOfLines={2}
            >
              {item.title}
            </Text>

            {item.description ? (
              <Text
                style={[styles.descriptionText, { color: colors.textSecondary }]}
                numberOfLines={2}
              >
                {item.description}
              </Text>
            ) : null}

            {/* Sub-info Row (Time & Priority Badge) */}
            <View style={styles.infoRow}>
              <View style={styles.timeRow}>
                <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
                <Text style={[styles.timeText, { color: colors.textSecondary }]}>
                  {getTimeString()}
                </Text>
              </View>

              {isHighPriority && (
                <View style={styles.priorityBadge}>
                  <Text style={styles.priorityBadgeText}>HIGH PRIORITY</Text>
                </View>
              )}

              {item.category && item.category !== 'Work' && (
                <Text style={[styles.categoryBadgeText, { color: colors.textSecondary }]}>
                  • {item.category}
                </Text>
              )}
            </View>
          </TouchableOpacity>

          {/* Action Buttons */}
          <View style={styles.actionsRow}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => onEdit && onEdit(item)}
              style={styles.actionIconButton}
            >
              <Ionicons name="create-outline" size={18} color={colors.textPrimary} />
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => onDelete && onDelete(item)}
              style={styles.actionIconButton}
            >
              <Ionicons name="trash-outline" size={18} color={colors.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    marginBottom: 12,
  },
  card: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  },
  accentStripe: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: '#FF6B6B',
  },
  cardInnerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  checkboxContainer: {
    padding: 6,
    marginRight: 6,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 21,
  },
  descriptionText: {
    fontSize: 13,
    fontWeight: '400',
    marginTop: 4,
    lineHeight: 18,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '400',
  },
  priorityBadge: {
    backgroundColor: 'rgba(255, 107, 107, 0.25)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  priorityBadgeText: {
    color: '#FF8E8E',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.4,
  },
  categoryBadgeText: {
    fontSize: 12,
    fontWeight: '500',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginLeft: 6,
  },
  actionIconButton: {
    padding: 5,
    borderRadius: 8,
  },
});
