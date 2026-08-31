import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  StatusBar,
  Dimensions,
  Platform,
} from 'react-native';

export default function WelcomeScreen({ onGetStarted }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4EFEA" />
      
      <View style={styles.container}>
        <View style={styles.illustrationContainer}>
          <Image
            source={require('../assets/onboarding_bg.jpg')}
            style={styles.illustrationImage}
            resizeMode="cover"
          />
        </View>

        <View style={styles.bottomSheetCard}>
          <Text style={styles.titleText}>TO-DOS</Text>
          <Text style={styles.subtitleText}>CATATAN ANDA</Text>

          <TouchableOpacity
            activeOpacity={0.88}
            onPress={onGetStarted}
            style={styles.getStartedBtn}
          >
            <Text style={styles.btnText}>Get Started</Text>
          </TouchableOpacity>
        </View>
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
    justifyContent: 'space-between',
  },
  illustrationContainer: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  illustrationImage: {
    width: '100%',
    height: '100%',
  },
  bottomSheetCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    paddingHorizontal: 28,
    paddingTop: 32,
    paddingBottom: Platform.OS === 'ios' ? 70 : 50,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 10,
  },
  titleText: {
    fontSize: 28,
    fontWeight: '600',
    color: '#3A3229',
    letterSpacing: 4,
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitleText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#8C7F73',
    letterSpacing: 4,
    marginBottom: 28,
    textAlign: 'center',
  },
  getStartedBtn: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: '#6D6053',
    borderRadius: 24,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  btnText: {
    color: '#F7F2EC',
    fontSize: 18,
    fontWeight: '600',
  },
});
