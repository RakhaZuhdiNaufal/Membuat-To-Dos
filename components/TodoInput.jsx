import React, { useState, forwardRef } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTodoStore } from '../store/useTodoStore';
import { useThemeStore } from '../store/useThemeStore';
import { themeColors } from '../constants/colors';

const TodoInput = forwardRef((props, ref) => {
  const [text, setText] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [shakeAnim] = useState(new Animated.Value(0));

  const addTodo = useTodoStore((state) => state.addTodo);
  const isDark = useThemeStore((state) => state.isDark);
  const colors = isDark ? themeColors.dark : themeColors.light;

  const triggerShake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 6, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -6, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 4, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };

  const handleAdd = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      setErrorMessage('Please type a task description.');
      triggerShake();
      setTimeout(() => setErrorMessage(''), 2500);
      return;
    }

    const success = addTodo(trimmed);
    if (success) {
      setText('');
      setErrorMessage('');
    }
  };

  return (
    <View style={styles.wrapper}>
      <Animated.View
        style={[
          styles.container,
          {
            backgroundColor: colors.inputBg,
            borderColor: errorMessage ? colors.accent : colors.border,
            transform: [{ translateX: shakeAnim }],
          },
        ]}
      >
        <TextInput
          ref={ref}
          style={[styles.input, { color: colors.inputText }]}
          placeholder="What needs to be done?"
          placeholderTextColor={colors.inputPlaceholder}
          value={text}
          onChangeText={(val) => {
            setText(val);
            if (errorMessage) setErrorMessage('');
          }}
          onSubmitEditing={handleAdd}
          returnKeyType="done"
        />

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleAdd}
          style={[styles.addButton, { backgroundColor: colors.cardElevated }]}
        >
          <Ionicons name="add" size={22} color={colors.cardElevatedText} />
        </TouchableOpacity>
      </Animated.View>

      {errorMessage ? (
        <Text style={[styles.errorText, { color: colors.textSecondary }]}>
          {errorMessage}
        </Text>
      ) : null}
    </View>
  );
});

export default TodoInput;

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 24,
    borderWidth: 1,
    paddingLeft: 18,
    paddingRight: 6,
    paddingVertical: 6,
    minHeight: 56,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    paddingVertical: 8,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  errorText: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 6,
    marginLeft: 18,
    fontStyle: 'italic',
  },
});
