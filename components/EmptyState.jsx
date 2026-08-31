import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { themeColors } from '../constants/colors';

export default function EmptyState({ type = 'all', onAction }) {
  const isDark = useThemeStore((state) => state.isDark);
  const colors = isDark ? themeColors.dark : themeColors.light;

  const getContent = () => {
    switch (type) {
      case 'completed':
        return {
          icon: 'checkmark-done-circle-outline',
          title: 'No completed tasks',
          subtitle: 'Tasks you mark as completed will appear right here.',
          showButton: false,
        };
      case 'active':
        return {
          icon: 'sparkles-outline',
          title: 'All caught up!',
          subtitle: 'You have no active pending tasks. Enjoy your day!',
          showButton: false,
        };
      case 'search':
        return {
          icon: 'search-outline',
          title: 'No tasks found',
          subtitle: 'Try searching with a different title or clear your search.',
          showButton: false,
        };
      case 'all':
      default:
        return {
          icon: 'checkbox-outline',
          title: 'No tasks yet',
          subtitle: 'Tap the + button below to add your first task.',
          showButton: false,
        };
    }
  };

  const content = getContent();

  return (
    <View style={styles.container}>
      <View style={[styles.iconCircle, { backgroundColor: colors.inputBg }]}>
        <Ionicons name={content.icon} size={48} color={colors.textSecondary} />
      </View>

      <Text style={[styles.title, { color: colors.textPrimary }]}>{content.title}</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        {content.subtitle}
      </Text>

      {content.showButton && onAction ? (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onAction}
          style={[styles.button, { backgroundColor: colors.cardElevated }]}
        >
          <Ionicons name="add-circle-outline" size={18} color={colors.cardElevatedText} />
          <Text style={[styles.buttonText, { color: colors.cardElevatedText }]}>
            {content.buttonText}
          </Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 48,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
    maxWidth: 260,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
