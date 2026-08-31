import React, { useState } from 'react';
import { SafeAreaView, View, StyleSheet, StatusBar } from 'react-native';
import { useTodoStore } from '../store/useTodoStore';
import { useThemeStore } from '../store/useThemeStore';
import { themeColors } from '../constants/colors';

import TopHeader from '../components/TopHeader';
import BottomTabBar from '../components/BottomTabBar';
import HomeTab from '../components/HomeTab';
import TasksTab from '../components/TasksTab';
import StatsTab from '../components/StatsTab';
import ProfileTab from '../components/ProfileTab';

import AddModal from '../components/AddModal';
import EditModal from '../components/EditModal';
import DeleteModal from '../components/DeleteModal';
import TaskDetailsModal from '../components/TaskDetailsModal';

import { useTodos } from '../hooks/useTodos';

export default function TodoScreen() {
  const { todos, loading, error } = useTodos();
  const activeTab = useTodoStore((state) => state.activeTab);
  const setActiveTab = useTodoStore((state) => state.setActiveTab);
  const isDark = useThemeStore((state) => state.isDark);
  const colors = isDark ? themeColors.dark : themeColors.light;

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeTab
            onAddPress={() => setIsAddModalOpen(true)}
            onEditItem={(item) => setEditingItem(item)}
            onDeleteItem={(item) => setDeletingItem(item)}
            onSelectTask={(item) => setSelectedTask(item)}
          />
        );
      case 'tasks':
        return (
          <TasksTab
            onAddPress={() => setIsAddModalOpen(true)}
            onEditItem={(item) => setEditingItem(item)}
            onDeleteItem={(item) => setDeletingItem(item)}
            onSelectTask={(item) => setSelectedTask(item)}
          />
        );
      case 'stats':
        return <StatsTab />;
      case 'profile':
        return <ProfileTab />;
      default:
        return (
          <HomeTab
            onAddPress={() => setIsAddModalOpen(true)}
            onEditItem={(item) => setEditingItem(item)}
            onDeleteItem={(item) => setDeletingItem(item)}
            onSelectTask={(item) => setSelectedTask(item)}
          />
        );
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={isDark ? colors.card : '#FFF9F3'} />

      <TopHeader onAvatarPress={() => setActiveTab('profile')} />

      <View style={styles.contentContainer}>{renderActiveTab()}</View>

      <BottomTabBar activeTab={activeTab} onTabChange={setActiveTab} />

      <AddModal visible={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />

      <EditModal
        visible={!!editingItem}
        item={editingItem}
        onClose={() => setEditingItem(null)}
      />

      <DeleteModal
        visible={!!deletingItem}
        item={deletingItem}
        onClose={() => setDeletingItem(null)}
      />

      <TaskDetailsModal
        visible={!!selectedTask}
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
        onEdit={(item) => {
          setSelectedTask(null);
          setEditingItem(item);
        }}
        onDelete={(item) => {
          setSelectedTask(null);
          setDeletingItem(item);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
  },
});
