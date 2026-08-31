import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { themeColors } from '../constants/colors';

export default function Navbar({ title = 'To-dos' }) {
  const isDark = useThemeStore((state) => state.isDark);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const colors = isDark ? themeColors.dark : themeColors.light;

  return (
    <View style={styles.navbar}>
      <View style={{ width: 44 }} />
      <Text style={[styles.brandTitle, { color: colors.textPrimary }]}>{title}</Text>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={toggleTheme}
        style={[styles.themeButton, { backgroundColor: colors.card }]}
      >
        <Ionicons
          name={isDark ? 'sunny-outline' : 'moon-outline'}
          size={20}
          color={colors.icon}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    marginTop: Platform.OS === 'android' ? 8 : 0,
    marginBottom: 4,
  },
  brandTitle: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  themeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
