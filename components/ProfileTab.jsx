import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
  Image,
  ScrollView,
  Modal,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTodoStore } from '../store/useTodoStore';
import { useThemeStore } from '../store/useThemeStore';
import { themeColors } from '../constants/colors';
import { useAuthStore } from '../store/useAuthStore';

const AVATAR_OPTIONS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=250&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=250&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=250&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=250&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=250&auto=format&fit=crop',
];

export default function ProfileTab() {
  const userName = useTodoStore((state) => state.userName);
  const userAvatar = useTodoStore((state) => state.userAvatar);
  const setUserAvatar = useTodoStore((state) => state.setUserAvatar);
  const isDark = useThemeStore((state) => state.isDark);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const clearCompleted = useTodoStore((state) => state.clearCompleted);

  const logout = useAuthStore((state) => state.logout);
  const colors = isDark ? themeColors.dark : themeColors.light;

  // Local state for notifications toggle
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  // Modals state: 'settings' | 'about' | 'logout' | 'avatar'
  const [activeModal, setActiveModal] = useState(null);
  const [nameInput, setNameInput] = useState(userName);
  const [customAvatarUrl, setCustomAvatarUrl] = useState('');

  const handleSaveSettings = () => {
    if (nameInput.trim()) {
      useTodoStore.setState({ userName: nameInput.trim() });
    }
    setActiveModal(null);
  };

  const handleConfirmLogout = () => {
    logout();
    setActiveModal(null);
  };

  const handleSelectAvatar = (url) => {
    setUserAvatar(url);
    setActiveModal(null);
  };

  const handleCustomAvatarSubmit = () => {
    if (customAvatarUrl.trim()) {
      setUserAvatar(customAvatarUrl.trim());
      setCustomAvatarUrl('');
      setActiveModal(null);
    }
  };

  const cardBg = isDark ? colors.card : '#FFF9F3';
  const iconCircleBg = isDark ? colors.background : '#E8DFD5';
  const textColor = isDark ? colors.textPrimary : '#3D342B';
  const subTextColor = isDark ? colors.textSecondary : '#8C7F73';

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => setActiveModal('avatar')}
          style={styles.avatarWrapper}
        >
          <Image
            source={{ uri: userAvatar }}
            style={styles.avatarImage}
          />
          <View style={styles.cameraBadge}>
            <Ionicons name="camera" size={14} color="#FFF9F3" />
          </View>
        </TouchableOpacity>

        <View style={styles.profileTextContainer}>
          <Text style={[styles.userName, { color: colors.textPrimary }]}>{userName}</Text>
          <Text style={[styles.userEmail, { color: colors.textSecondary }]}>
            alex.dev@todos.app
          </Text>
        </View>
      </View>

      {/* Settings Options List */}
      <View style={styles.settingsGroup}>
        {/* 1. Dark Mode Option */}
        <View style={[styles.settingCard, { backgroundColor: cardBg }]}>
          <View style={styles.settingLeft}>
            <View style={[styles.iconCircle, { backgroundColor: iconCircleBg }]}>
              <Ionicons name="moon-outline" size={20} color={textColor} />
            </View>
            <View>
              <Text style={[styles.settingTitle, { color: textColor }]}>Dark Mode</Text>
              <Text style={[styles.settingSub, { color: subTextColor }]}>
                Switch to dark theme
              </Text>
            </View>
          </View>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: '#D6CBC0', true: '#6C6053' }}
            thumbColor="#FFF9F3"
          />
        </View>

        {/* 2. Notifications Option */}
        <View style={[styles.settingCard, { backgroundColor: cardBg }]}>
          <View style={styles.settingLeft}>
            <View style={[styles.iconCircle, { backgroundColor: iconCircleBg }]}>
              <Ionicons name="notifications-outline" size={20} color={textColor} />
            </View>
            <View>
              <Text style={[styles.settingTitle, { color: textColor }]}>Notifications</Text>
              <Text style={[styles.settingSub, { color: subTextColor }]}>
                {notificationsEnabled ? 'Manage alerts (Active)' : 'Manage alerts (Off)'}
              </Text>
            </View>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: '#D6CBC0', true: '#6C6053' }}
            thumbColor="#FFF9F3"
          />
        </View>

        {/* 3. Task Settings Option */}
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={() => {
            setNameInput(userName);
            setActiveModal('settings');
          }}
          style={[styles.settingCard, { backgroundColor: cardBg }]}
        >
          <View style={styles.settingLeft}>
            <View style={[styles.iconCircle, { backgroundColor: iconCircleBg }]}>
              <Ionicons name="settings-outline" size={20} color={textColor} />
            </View>
            <View>
              <Text style={[styles.settingTitle, { color: textColor }]}>Task Settings</Text>
              <Text style={[styles.settingSub, { color: subTextColor }]}>
                Defaults and preferences
              </Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={subTextColor} />
        </TouchableOpacity>

        {/* 4. About Option */}
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={() => setActiveModal('about')}
          style={[styles.settingCard, { backgroundColor: cardBg }]}
        >
          <View style={styles.settingLeft}>
            <View style={[styles.iconCircle, { backgroundColor: iconCircleBg }]}>
              <Ionicons name="information-circle-outline" size={20} color={textColor} />
            </View>
            <View>
              <Text style={[styles.settingTitle, { color: textColor }]}>About</Text>
              <Text style={[styles.settingSub, { color: subTextColor }]}>App version 2.4.1</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={subTextColor} />
        </TouchableOpacity>

        {/* 5. Logout Button */}
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={() => setActiveModal('logout')}
          style={[styles.settingCard, styles.logoutCard, { backgroundColor: cardBg }]}
        >
          <View style={styles.settingLeft}>
            <View style={[styles.iconCircle, { backgroundColor: iconCircleBg }]}>
              <Ionicons name="log-out-outline" size={20} color={textColor} />
            </View>
            <Text style={[styles.settingTitle, { color: textColor }]}>
              Logout
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={subTextColor} />
        </TouchableOpacity>
      </View>

      {/* --- MODALS --- */}

      {/* 1. Change Avatar Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={activeModal === 'avatar'}
        onRequestClose={() => setActiveModal(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: cardBg }]}>
            <Text style={[styles.modalHeaderTitle, { color: textColor }]}>Change Profile Picture</Text>
            <Text style={[styles.modalFieldLabel, { color: subTextColor }]}>
              Select an aesthetic avatar below:
            </Text>

            <View style={styles.avatarGrid}>
              {AVATAR_OPTIONS.map((imgUrl, index) => (
                <TouchableOpacity
                  key={index}
                  activeOpacity={0.8}
                  onPress={() => handleSelectAvatar(imgUrl)}
                  style={[
                    styles.avatarGridItem,
                    userAvatar === imgUrl && styles.avatarGridSelected,
                  ]}
                >
                  <Image source={{ uri: imgUrl }} style={styles.gridImage} />
                  {userAvatar === imgUrl && (
                    <View style={styles.selectedCheckOverlay}>
                      <Ionicons name="checkmark" size={16} color="#FFF9F3" />
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.modalField}>
              <Text style={[styles.modalFieldLabel, { color: subTextColor }]}>Or paste image URL:</Text>
              <TextInput
                style={[styles.modalInput, { color: textColor }]}
                value={customAvatarUrl}
                onChangeText={setCustomAvatarUrl}
                placeholder="https://example.com/photo.jpg"
                placeholderTextColor={subTextColor}
              />
            </View>

            <View style={styles.modalActionRow}>
              <TouchableOpacity
                onPress={() => setActiveModal(null)}
                style={styles.modalCancelBtn}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              {customAvatarUrl.trim() ? (
                <TouchableOpacity
                  onPress={handleCustomAvatarSubmit}
                  style={styles.modalSaveBtn}
                >
                  <Text style={styles.saveBtnText}>Apply</Text>
                </TouchableOpacity>
              ) : null}
            </View>
          </View>
        </View>
      </Modal>

      {/* 2. Task Settings Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={activeModal === 'settings'}
        onRequestClose={() => setActiveModal(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: cardBg }]}>
            <Text style={[styles.modalHeaderTitle, { color: textColor }]}>Task Settings</Text>
            
            <View style={styles.modalField}>
              <Text style={[styles.modalFieldLabel, { color: subTextColor }]}>User Profile Name</Text>
              <TextInput
                style={[styles.modalInput, { color: textColor }]}
                value={nameInput}
                onChangeText={setNameInput}
                placeholder="Enter your name"
                placeholderTextColor={subTextColor}
              />
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={clearCompleted}
              style={styles.clearBtn}
            >
              <Ionicons name="trash-bin-outline" size={18} color="#3D342B" />
              <Text style={styles.clearBtnText}>Clear Completed Tasks</Text>
            </TouchableOpacity>

            <View style={styles.modalActionRow}>
              <TouchableOpacity
                onPress={() => setActiveModal(null)}
                style={styles.modalCancelBtn}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleSaveSettings}
                style={styles.modalSaveBtn}
              >
                <Text style={styles.saveBtnText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* 3. About Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={activeModal === 'about'}
        onRequestClose={() => setActiveModal(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: cardBg }]}>
            <View style={styles.aboutHeader}>
              <Ionicons name="checkmark-circle" size={44} color="#6C6053" />
              <Text style={[styles.modalHeaderTitle, { color: textColor, marginTop: 8 }]}>
                To-dos
              </Text>
              <Text style={[styles.modalFieldLabel, { color: subTextColor }]}>Version 2.4.1</Text>
            </View>

            <Text style={[styles.aboutText, { color: textColor }]}>
              To-dos is your clean, quiet productivity companion built to keep you organized and focused on what matters most.
            </Text>

            <TouchableOpacity
              onPress={() => setActiveModal(null)}
              style={styles.modalSaveBtn}
            >
              <Text style={styles.saveBtnText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* 4. Logout Confirmation Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={activeModal === 'logout'}
        onRequestClose={() => setActiveModal(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: cardBg }]}>
            <Text style={[styles.modalHeaderTitle, { color: textColor }]}>Log out</Text>
            <Text style={[styles.aboutText, { color: subTextColor }]}>
              Are you sure you want to log out of your To-dos account?
            </Text>

            <View style={styles.modalActionRow}>
              <TouchableOpacity
                onPress={() => setActiveModal(null)}
                style={styles.modalCancelBtn}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleConfirmLogout}
                style={styles.modalSaveBtn}
              >
                <Text style={styles.saveBtnText}>Log out</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 90,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    gap: 16,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatarImage: {
    width: 68,
    height: 68,
    borderRadius: 34,
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#6C6053',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFF9F3',
  },
  profileTextContainer: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: '600',
  },
  userEmail: {
    fontSize: 13,
    fontWeight: '500',
    marginTop: 2,
  },
  settingsGroup: {
    gap: 12,
  },
  settingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  logoutCard: {
    marginTop: 8,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  settingSub: {
    fontSize: 12,
    marginTop: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 24,
    padding: 22,
    gap: 16,
  },
  modalHeaderTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  modalField: {
    gap: 6,
  },
  modalFieldLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  modalInput: {
    backgroundColor: 'rgba(0,0,0,0.06)',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    fontWeight: '500',
    outlineStyle: 'none',
  },
  avatarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
    marginVertical: 4,
  },
  avatarGridItem: {
    width: 60,
    height: 60,
    borderRadius: 30,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  },
  avatarGridSelected: {
    borderColor: '#6C6053',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  selectedCheckOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(108, 96, 83, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#E8DFD5',
    paddingVertical: 12,
    borderRadius: 16,
  },
  clearBtnText: {
    color: '#3D342B',
    fontSize: 14,
    fontWeight: '600',
  },
  modalActionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
  },
  modalCancelBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.06)',
  },
  cancelBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3D342B',
  },
  modalSaveBtn: {
    backgroundColor: '#E8DFD5',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 14,
    alignItems: 'center',
  },
  saveBtnText: {
    color: '#3D342B',
    fontSize: 14,
    fontWeight: '600',
  },
  aboutHeader: {
    alignItems: 'center',
  },
  aboutText: {
    fontSize: 14,
    lineHeight: 20,
  },
});
