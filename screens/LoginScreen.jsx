import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  ScrollView,
  Image,
} from 'react-native';
import { useAuth } from '../hooks/useAuth';

export default function LoginScreen({ onNavigateToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');

  const { login, loading, error: authError } = useAuth();

  const handleLogin = async () => {
    setLocalError('');
    const result = await login(email, password);
    if (!result.success) {
      setLocalError(result.error || 'Login gagal.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4EFEA" />
      <View style={styles.container}>
        <View style={styles.fixedBgContainer}>
          <Image
            source={require('../assets/onboarding_bg.jpg')}
            style={styles.illustrationImage}
            resizeMode="cover"
          />
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.sheetWrapper}
        >
          <View style={styles.bottomSheetCard}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.scrollContent}
            >
              <View style={styles.headerSection}>
                <Text style={styles.titleText}>TO-DOS</Text>
                <Text style={styles.subtitleText}>MASUK KE AKUN ANDA</Text>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>Email</Text>
                <TextInput
                  style={styles.inputBox}
                  value={email}
                  onChangeText={(val) => {
                    setEmail(val);
                    if (localError) setLocalError('');
                  }}
                  placeholder="Masukkan email Anda"
                  placeholderTextColor="#A09588"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>Password</Text>
                <TextInput
                  style={styles.inputBox}
                  value={password}
                  onChangeText={(val) => {
                    setPassword(val);
                    if (localError) setLocalError('');
                  }}
                  placeholder="Masukkan password"
                  placeholderTextColor="#A09588"
                  secureTextEntry
                />
              </View>

              {(localError || authError) ? (
                <Text style={styles.errorText}>{localError || authError}</Text>
              ) : null}

              <TouchableOpacity
                activeOpacity={0.88}
                onPress={handleLogin}
                style={styles.submitBtn}
              >
                <Text style={styles.submitBtnText}>Login</Text>
              </TouchableOpacity>

              <View style={styles.footerRow}>
                <Text style={styles.footerText}>Belum punya akun?</Text>
                <TouchableOpacity onPress={onNavigateToRegister}>
                  <Text style={styles.footerLink}> Register</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4EFEA',
  },
  container: {
    flex: 1,
  },
  fixedBgContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '55%',
    zIndex: 0,
    overflow: 'hidden',
  },
  illustrationImage: {
    width: '100%',
    height: '100%',
  },
  sheetWrapper: {
    flex: 1,
    marginTop: '46%',
    zIndex: 1,
  },
  bottomSheetCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    minHeight: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 10,
  },
  scrollContent: {
    paddingHorizontal: 28,
    paddingTop: 32,
    paddingBottom: Platform.OS === 'ios' ? 70 : 50,
    gap: 16,
    flexGrow: 1,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 8,
  },
  titleText: {
    fontSize: 28,
    fontWeight: '600',
    color: '#3A3229',
    letterSpacing: 4,
    marginBottom: 4,
    textAlign: 'center',
  },
  subtitleText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#8C7F73',
    letterSpacing: 3,
    textAlign: 'center',
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3A3229',
  },
  inputBox: {
    backgroundColor: '#F9F6F0',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    fontWeight: '500',
    color: '#3A3229',
    outlineStyle: 'none',
    borderWidth: 1,
    borderColor: '#EFE9DF',
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
  },
  submitBtn: {
    backgroundColor: '#6D6053',
    borderRadius: 24,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  submitBtnText: {
    color: '#F7F2EC',
    fontSize: 18,
    fontWeight: '600',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 14,
  },
  footerText: {
    fontSize: 14,
    color: '#8C7F73',
    fontWeight: '400',
  },
  footerLink: {
    fontSize: 14,
    color: '#3A3229',
    fontWeight: '600',
  },
});
