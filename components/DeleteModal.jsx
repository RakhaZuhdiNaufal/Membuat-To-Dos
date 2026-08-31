import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTodoStore } from '../store/useTodoStore';
import { useThemeStore } from '../store/useThemeStore';
import { themeColors } from '../constants/colors';

export default function DeleteModal({ visible, item, onClose }) {
  const removeTodo = useTodoStore((state) => state.removeTodo);
  const isDark = useThemeStore((state) => state.isDark);
  const colors = isDark ? themeColors.dark : themeColors.light;

  const handleConfirmDelete = () => {
    if (item) {
      removeTodo(item.id);
      onClose();
    }
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={[styles.overlay, { backgroundColor: colors.modalOverlay }]}>
        <View
          style={[
            styles.modalContainer,
            { backgroundColor: colors.modalContainer },
          ]}
        >
          {/* Header Icon */}
          <View style={[styles.iconCircle, { backgroundColor: colors.inputBg }]}>
            <Ionicons name="trash-outline" size={28} color={colors.textPrimary} />
          </View>

          <Text style={[styles.title, { color: colors.textPrimary }]}>Delete task?</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Are you sure you want to remove this task?
          </Text>
          {item?.title ? (
            <Text
              style={[styles.itemPreview, { color: colors.textPrimary }]}
              numberOfLines={2}
            >
              "{item.title}"
            </Text>
          ) : null}

          {/* Action Buttons */}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onClose}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleConfirmDelete}
              style={[styles.deleteButton, { backgroundColor: colors.cardElevated }]}
            >
              <Text style={[styles.deleteButtonText, { color: colors.cardElevatedText }]}>
                Delete
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  modalContainer: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '400',
    textAlign: 'center',
    marginBottom: 8,
  },
  itemPreview: {
    fontSize: 13,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: '500',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    width: '100%',
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(247, 242, 236, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F7F2EC',
  },
  deleteButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  deleteButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
