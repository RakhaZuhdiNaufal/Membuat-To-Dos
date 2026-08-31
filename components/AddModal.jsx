import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTodoStore } from '../store/useTodoStore';
import { useThemeStore } from '../store/useThemeStore';
import { themeColors } from '../constants/colors';

export default function AddModal({ visible, onClose }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('Today');
  const [time, setTime] = useState('10:00 AM');
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('Work');
  const [error, setError] = useState('');

  // Sub-tasks / Checklist pengerjaan state
  const [subtaskText, setSubtaskText] = useState('');
  const [subtasks, setSubtasks] = useState([]);

  const addTodo = useTodoStore((state) => state.addTodo);
  const isDark = useThemeStore((state) => state.isDark);
  const colors = isDark ? themeColors.dark : themeColors.light;

  useEffect(() => {
    if (visible) {
      setTitle('');
      setDescription('');
      setDate('Today');
      setTime('10:00 AM');
      setPriority('Medium');
      setCategory('Work');
      setSubtaskText('');
      setSubtasks([]);
      setError('');
    }
  }, [visible]);

  const handleAddSubtask = () => {
    const trimmed = subtaskText.trim();
    if (!trimmed) return;
    setSubtasks([
      ...subtasks,
      { id: Date.now().toString() + Math.random().toString(36).substring(2, 4), title: trimmed, completed: false },
    ]);
    setSubtaskText('');
  };

  const handleRemoveSubtask = (id) => {
    setSubtasks(subtasks.filter((s) => s.id !== id));
  };

  const handleAdd = () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError('Task title cannot be empty.');
      return;
    }

    const success = addTodo({
      title: trimmedTitle,
      description,
      date,
      time,
      priority,
      category,
      subtasks,
    });

    if (success) {
      onClose();
    }
  };

  const priorities = ['Low', 'Medium', 'High'];
  const categories = ['Work', 'Personal', 'Urgent', 'Study'];

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.fullOverlay}
      >
        <View style={[styles.modalScreen, { backgroundColor: isDark ? colors.background : '#6D6053' }]}>
          {/* Top Back Nav Row */}
          <View style={styles.navRow}>
            <TouchableOpacity onPress={onClose} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color="#F7F2EC" />
            </TouchableOpacity>
            <Text style={styles.navTitle}>New Task</Text>
            <View style={{ width: 36 }} />
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.formContainer}>
            {/* Task Title Input */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Task Title</Text>
              <TextInput
                style={[
                  styles.whiteInput,
                  { borderColor: error ? '#FF6B6B' : 'transparent', borderWidth: error ? 1 : 0 },
                ]}
                value={title}
                onChangeText={(val) => {
                  setTitle(val);
                  if (error) setError('');
                }}
                placeholder="What needs to be done?"
                placeholderTextColor="#A09588"
              />
              {error ? <Text style={styles.errorText}>{error}</Text> : null}
            </View>

            {/* Description Textarea */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Description</Text>
              <TextInput
                style={[styles.whiteInput, styles.textArea]}
                value={description}
                onChangeText={setDescription}
                placeholder="Add any extra details here..."
                placeholderTextColor="#A09588"
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>

            {/* Checklist Pengerjaan / Sub-tasks Section */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Checklist Pengerjaan (Sub-tasks)</Text>
              <View style={styles.subtaskInputRow}>
                <TextInput
                  style={[styles.whiteInput, styles.subtaskInput]}
                  value={subtaskText}
                  onChangeText={setSubtaskText}
                  placeholder="Tambahkan langkah pengerjaan..."
                  placeholderTextColor="#A09588"
                  onSubmitEditing={handleAddSubtask}
                  returnKeyType="done"
                />
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={handleAddSubtask}
                  style={styles.addSubtaskBtn}
                >
                  <Ionicons name="add" size={22} color="#3A3229" />
                </TouchableOpacity>
              </View>

              {/* Added Sub-tasks List */}
              {subtasks.length > 0 && (
                <View style={styles.subtasksList}>
                  {subtasks.map((sub, idx) => (
                    <View key={sub.id} style={styles.subtaskItemRow}>
                      <Ionicons name="checkbox-outline" size={18} color="#8C7F73" />
                      <Text style={styles.subtaskItemTitle}>{idx + 1}. {sub.title}</Text>
                      <TouchableOpacity onPress={() => handleRemoveSubtask(sub.id)}>
                        <Ionicons name="trash-outline" size={16} color="#FF6B6B" />
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              )}
            </View>

            {/* Date & Time Row */}
            <View style={styles.rowTwoCols}>
              <View style={[styles.fieldGroup, { flex: 1 }]}>
                <Text style={styles.fieldLabel}>Date</Text>
                <View style={styles.pickerBox}>
                  <Ionicons name="calendar-outline" size={18} color="#8C7F73" />
                  <TextInput
                    style={styles.pickerInput}
                    value={date}
                    onChangeText={setDate}
                    placeholder="Today"
                    placeholderTextColor="#A09588"
                  />
                </View>
              </View>

              <View style={[styles.fieldGroup, { flex: 1 }]}>
                <Text style={styles.fieldLabel}>Time</Text>
                <View style={styles.pickerBox}>
                  <Ionicons name="time-outline" size={18} color="#8C7F73" />
                  <TextInput
                    style={styles.pickerInput}
                    value={time}
                    onChangeText={setTime}
                    placeholder="10:00 AM"
                    placeholderTextColor="#A09588"
                  />
                </View>
              </View>
            </View>

            {/* Priority Pill Selector */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Priority</Text>
              <View style={styles.priorityContainer}>
                {priorities.map((p) => {
                  const isActive = priority === p;
                  return (
                    <TouchableOpacity
                      key={p}
                      activeOpacity={0.8}
                      onPress={() => setPriority(p)}
                      style={[
                        styles.priorityPill,
                        isActive && styles.priorityPillActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.priorityText,
                          {
                            color: isActive ? '#3A3229' : '#C5BBB0',
                            fontWeight: isActive ? '700' : '500',
                          },
                        ]}
                      >
                        {p}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Category Dropdown Box */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Category</Text>
              <View style={styles.categoryDropdownRow}>
                {categories.map((cat) => {
                  const isActive = category === cat;
                  return (
                    <TouchableOpacity
                      key={cat}
                      activeOpacity={0.8}
                      onPress={() => setCategory(cat)}
                      style={[
                        styles.catChip,
                        isActive && styles.catChipActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.catChipText,
                          {
                            color: isActive ? '#3A3229' : '#F7F2EC',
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

            {/* Submit Add Task Button */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleAdd}
              style={styles.submitBtn}
            >
              <Ionicons name="add" size={24} color="#3A3229" />
              <Text style={styles.submitBtnText}>Add Task</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fullOverlay: {
    flex: 1,
  },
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
  formContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 16,
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#C5BBB0',
    marginBottom: 4,
  },
  whiteInput: {
    backgroundColor: '#F7F2EC',
    color: '#3A3229',
    fontSize: 15,
    fontWeight: '500',
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 14,
    outlineStyle: 'none',
  },
  textArea: {
    minHeight: 80,
  },
  subtaskInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  subtaskInput: {
    flex: 1,
  },
  addSubtaskBtn: {
    width: 48,
    height: 48,
    borderRadius: 18,
    backgroundColor: '#E6DDD2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  subtasksList: {
    marginTop: 8,
    gap: 6,
  },
  subtaskItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F2EC',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    gap: 10,
  },
  subtaskItemTitle: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#3A3229',
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
    marginLeft: 4,
  },
  rowTwoCols: {
    flexDirection: 'row',
    gap: 12,
  },
  pickerBox: {
    backgroundColor: '#F7F2EC',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pickerInput: {
    flex: 1,
    color: '#3A3229',
    fontSize: 15,
    fontWeight: '600',
    outlineStyle: 'none',
  },
  priorityContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    borderRadius: 22,
    padding: 4,
    gap: 4,
  },
  priorityPill: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  priorityPillActive: {
    backgroundColor: '#E6DDD2',
  },
  priorityText: {
    fontSize: 14,
  },
  categoryDropdownRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  catChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  catChipActive: {
    backgroundColor: '#F7F2EC',
  },
  catChipText: {
    fontSize: 13,
  },
  submitBtn: {
    backgroundColor: '#E6DDD2',
    borderRadius: 22,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  submitBtnText: {
    color: '#3A3229',
    fontSize: 17,
    fontWeight: '600',
  },
});
