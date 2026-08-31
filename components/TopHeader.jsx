import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTodoStore } from '../store/useTodoStore';
import { useThemeStore } from '../store/useThemeStore';
import { themeColors } from '../constants/colors';

export default function TopHeader({ onAvatarPress }) {
  const searchQuery = useTodoStore((state) => state.searchQuery);
  const setSearchQuery = useTodoStore((state) => state.setSearchQuery);
  const userAvatar = useTodoStore((state) => state.userAvatar);
  const isDark = useThemeStore((state) => state.isDark);
  const colors = isDark ? themeColors.dark : themeColors.light;

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Bright header colors
  const headerBg = isDark ? colors.card : '#FFF9F3';
  const textColor = isDark ? colors.textPrimary : '#3A3229';
  const iconColor = isDark ? colors.textPrimary : '#3A3229';

  return (
    <View style={[styles.headerContainer, { backgroundColor: headerBg }]}>
      <View style={styles.topRow}>
        {/* Left Avatar */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onAvatarPress}
          style={styles.avatarButton}
        >
          <Image
            source={{ uri: userAvatar }}
            style={styles.avatarImage}
          />
        </TouchableOpacity>

        {/* Center Title */}
        <Text style={[styles.title, { color: textColor }]}>To-dos</Text>

        {/* Right Search Icon */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setIsSearchOpen(!isSearchOpen)}
          style={styles.iconButton}
        >
          <Ionicons
            name={isSearchOpen ? 'close-outline' : 'search-outline'}
            size={24}
            color={iconColor}
          />
        </TouchableOpacity>
      </View>

      {/* Expandable Search Bar */}
      {isSearchOpen && (
        <View style={[styles.searchBar, { backgroundColor: isDark ? colors.inputBg : '#F7F2EC' }]}>
          <Ionicons name="search-outline" size={18} color={isDark ? colors.textSecondary : '#8C7F73'} />
          <TextInput
            style={[styles.searchInput, { color: textColor }]}
            placeholder="Search tasks..."
            placeholderTextColor={isDark ? colors.textSecondary : '#A09588'}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color={isDark ? colors.textSecondary : '#8C7F73'} />
            </TouchableOpacity>
          ) : null}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 14 : 10,
    paddingBottom: 14,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  avatarButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    letterSpacing: -0.3,
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    marginTop: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    outlineStyle: 'none',
  },
});
