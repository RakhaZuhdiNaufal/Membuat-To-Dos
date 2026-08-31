import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTodoStore } from '../store/useTodoStore';
import { useThemeStore } from '../store/useThemeStore';
import { themeColors } from '../constants/colors';

export default function BottomTabBar() {
  const activeTab = useTodoStore((state) => state.activeTab);
  const setActiveTab = useTodoStore((state) => state.setActiveTab);
  const isDark = useThemeStore((state) => state.isDark);
  const colors = isDark ? themeColors.dark : themeColors.light;

  const tabs = [
    { id: 'home', label: 'Home', icon: 'home-outline', activeIcon: 'home' },
    { id: 'tasks', label: 'Tasks', icon: 'options-outline', activeIcon: 'options' },
    { id: 'stats', label: 'Stats', icon: 'analytics-outline', activeIcon: 'analytics' },
    { id: 'profile', label: 'Profile', icon: 'person-outline', activeIcon: 'person' },
  ];

  return (
    <View style={styles.outerContainer}>
      <View style={[styles.barContainer, { backgroundColor: isDark ? colors.card : '#E8DFD5' }]}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              activeOpacity={0.7}
              onPress={() => setActiveTab(tab.id)}
              style={styles.tabItem}
            >
              <Ionicons
                name={isActive ? tab.activeIcon : tab.icon}
                size={22}
                color={isActive ? (isDark ? colors.textPrimary : '#3D342B') : (isDark ? colors.textSecondary : '#8C7F73')}
              />
              <Text
                style={[
                  styles.tabLabel,
                  {
                    color: isActive ? (isDark ? colors.textPrimary : '#3D342B') : (isDark ? colors.textSecondary : '#8C7F73'),
                    fontWeight: isActive ? '600' : '400',
                  },
                ]}
              >
                {tab.label}
              </Text>

              {isActive && <View style={[styles.activeDot, { backgroundColor: isDark ? colors.textPrimary : '#3D342B' }]} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 0,
  },
  barContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingVertical: 10,
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 10,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 12,
    minWidth: 64,
  },
  tabLabel: {
    fontSize: 11,
    marginTop: 3,
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 3,
  },
});
