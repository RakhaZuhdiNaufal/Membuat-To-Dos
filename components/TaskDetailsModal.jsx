import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTodoStore } from '../store/useTodoStore';
import { useThemeStore } from '../store/useThemeStore';
import { themeColors } from '../constants/colors';

export default function TaskDetailsModal({ visible, item, onClose }) {
  const toggleTodo = useTodoStore((state) => state.toggleTodo);
  const toggleSubtask = useTodoStore((state) => state.toggleSubtask);
  const isDark = useThemeStore((state) => state.isDark);
  const colors = isDark ? themeColors.dark : themeColors.light;

  // Retrieve LIVE item directly from Zustand store so re-renders happen instantly in real-time!
  const liveItem = useTodoStore((state) => state.todos.find((t) => t.id === item?.id)) || item;

  if (!liveItem) return null;

  const handleToggleCompleted = () => {
    toggleTodo(liveItem.id);
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={[styles.modalScreen, { backgroundColor: isDark ? colors.background : '#6D6053' }]}>
        {/* Top Header Row */}
        <View style={styles.navRow}>
          <TouchableOpacity onPress={onClose} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#F7F2EC" />
          </TouchableOpacity>
          <Text style={styles.navTitle}>Task Details</Text>
          <TouchableOpacity style={styles.searchButton}>
            <Ionicons name="search-outline" size={22} color="#F7F2EC" />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* Main Card */}
          <View style={[styles.mainCard, { backgroundColor: colors.card }]}>
            {/* Badges Row */}
            <View style={styles.badgesRow}>
              <View style={styles.badgePill}>
                <Text style={styles.badgeText}>{liveItem.category || 'Work'}</Text>
              </View>
              {liveItem.priority === 'High' && (
                <View style={styles.badgePill}>
                  <Ionicons name="flag" size={12} color="#F7F2EC" />
                  <Text style={styles.badgeText}>High</Text>
                </View>
              )}
              <View style={[styles.badgePill, styles.statusPill]}>
                <Text style={styles.statusPillText}>
                  {liveItem.completed ? 'Completed' : 'In Progress'}
                </Text>
              </View>
            </View>

            {/* Task Title */}
            <Text style={styles.taskTitle}>
              {liveItem.title || 'Finalize Q3 Strategy Presentation'}
            </Text>

            {/* Description */}
            {liveItem.description ? (
              <Text style={styles.taskDescription}>{liveItem.description}</Text>
            ) : null}
          </View>

          {/* Sub-tasks / Checklist Pengerjaan Card */}
          {liveItem.subtasks && liveItem.subtasks.length > 0 && (
            <View style={[styles.mainCard, { backgroundColor: colors.card }]}>
              <View style={styles.subtaskHeaderRow}>
                <Ionicons name="checkbox" size={18} color="#F7F2EC" />
                <Text style={styles.subtaskHeaderTitle}>Checklist Pengerjaan</Text>
              </View>

              <View style={styles.subtaskListContainer}>
                {liveItem.subtasks.map((sub) => (
                  <TouchableOpacity
                    key={sub.id}
                    activeOpacity={0.7}
                    onPress={() => toggleSubtask(liveItem.id, sub.id)}
                    style={styles.subtaskCheckRow}
                  >
                    <Ionicons
                      name={sub.completed ? 'checkmark-circle' : 'ellipse-outline'}
                      size={22}
                      color={sub.completed ? '#E6DDD2' : '#F7F2EC'}
                    />
                    <Text
                      style={[
                        styles.subtaskCheckText,
                        sub.completed && { textDecorationLine: 'line-through', opacity: 0.7 },
                      ]}
                    >
                      {sub.title}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Due Date & Team Grid */}
          <View style={styles.gridRow}>
            {/* Due Date Box */}
            <View style={[styles.gridBox, { backgroundColor: colors.card }]}>
              <View style={styles.boxHeaderRow}>
                <Ionicons name="calendar-outline" size={16} color="#C5BBB0" />
                <Text style={styles.boxHeaderTitle}>DUE DATE</Text>
              </View>
              <Text style={styles.boxMainValue}>{liveItem.date || 'Oct 24, 2023'}</Text>
              <Text style={styles.boxSubValue}>{liveItem.time || '2:00 PM EST'}</Text>
            </View>

            {/* Team Lead Box */}
            <View style={[styles.gridBox, { backgroundColor: colors.card }]}>
              <View style={styles.boxHeaderRow}>
                <Ionicons name="people-outline" size={16} color="#C5BBB0" />
                <Text style={styles.boxHeaderTitle}>TEAM</Text>
              </View>
              <View style={styles.teamMemberRow}>
                <Image
                  source={{
                    uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop',
                  }}
                  style={styles.teamAvatar}
                />
                <View>
                  <Text style={styles.teamName}>Sarah Jenkins</Text>
                  <Text style={styles.teamRole}>Lead</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Mark as Completed Button */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleToggleCompleted}
            style={styles.actionBtn}
          >
            <Ionicons
              name={liveItem.completed ? 'checkmark-circle' : 'checkmark-circle-outline'}
              size={24}
              color="#3A3229"
            />
            <Text style={styles.actionBtnText}>
              {liveItem.completed ? 'Completed' : 'Mark as Completed'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalScreen: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? 12 : 24,
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  backButton: {
    padding: 6,
  },
  navTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#F7F2EC',
  },
  searchButton: {
    padding: 6,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 16,
  },
  mainCard: {
    borderRadius: 24,
    padding: 22,
  },
  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
    flexWrap: 'wrap',
  },
  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
  },
  badgeText: {
    color: '#F7F2EC',
    fontSize: 13,
    fontWeight: '500',
  },
  statusPill: {
    backgroundColor: '#F7F2EC',
  },
  statusPillText: {
    color: '#3A3229',
    fontSize: 13,
    fontWeight: '600',
  },
  taskTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#F7F2EC',
    letterSpacing: -0.3,
    marginBottom: 12,
    lineHeight: 28,
  },
  taskDescription: {
    fontSize: 14,
    fontWeight: '400',
    color: '#C5BBB0',
    lineHeight: 20,
  },
  subtaskHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  subtaskHeaderTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F7F2EC',
  },
  subtaskListContainer: {
    gap: 8,
  },
  subtaskCheckRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 6,
  },
  subtaskCheckText: {
    fontSize: 14,
    fontWeight: '400',
    color: '#F7F2EC',
  },
  gridRow: {
    flexDirection: 'row',
    gap: 12,
  },
  gridBox: {
    flex: 1,
    borderRadius: 20,
    padding: 16,
  },
  boxHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  boxHeaderTitle: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.8,
    color: '#C5BBB0',
  },
  boxMainValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F7F2EC',
  },
  boxSubValue: {
    fontSize: 13,
    fontWeight: '400',
    color: '#C5BBB0',
    marginTop: 4,
  },
  teamMemberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  teamAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
  },
  teamName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F7F2EC',
  },
  teamRole: {
    fontSize: 12,
    color: '#C5BBB0',
  },
  actionBtn: {
    backgroundColor: '#F7F2EC',
    borderRadius: 22,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  actionBtnText: {
    color: '#3A3229',
    fontSize: 17,
    fontWeight: '600',
  },
});
