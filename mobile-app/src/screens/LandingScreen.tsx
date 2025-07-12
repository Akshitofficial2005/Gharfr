import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../constants/theme';

interface LandingScreenProps {
  navigation: any;
}

const LandingScreen: React.FC<LandingScreenProps> = ({ navigation }) => {
  const [selectedGender, setSelectedGender] = useState<'male' | 'female' | null>(null);

  useEffect(() => {
    checkSavedPreference();
  }, []);

  const checkSavedPreference = async () => {
    try {
      const savedGender = await AsyncStorage.getItem('preferredGender');
      if (savedGender) {
        navigation.replace('Main');
      }
    } catch (error) {
      console.error('Error checking saved preference:', error);
    }
  };

  const handleGenderSelect = async (gender: 'male' | 'female') => {
    setSelectedGender(gender);
    try {
      await AsyncStorage.setItem('preferredGender', gender);
      setTimeout(() => {
        navigation.replace('Main');
      }, 200);
    } catch (error) {
      console.error('Error saving preference:', error);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary[600]} />
      
      <View style={styles.content}>
        <View style={styles.card}>
          {/* Logo */}
          <View style={styles.logoContainer}>
            <View style={styles.logoIcon}>
              <Text style={styles.logoEmoji}>🏠</Text>
            </View>
            <Text style={styles.logoText}>Ghar</Text>
          </View>

          {/* Welcome Message */}
          <Text style={styles.title}>Welcome to Ghar</Text>
          <Text style={styles.subtitle}>
            Premium co-living spaces designed for modern living
          </Text>

          {/* Gender Selection */}
          <View style={styles.selectionContainer}>
            <Text style={styles.selectionTitle}>I'm looking for:</Text>
            
            <TouchableOpacity
              style={[
                styles.genderButton,
                styles.maleButton,
                selectedGender === 'male' && styles.selectedMale,
              ]}
              onPress={() => handleGenderSelect('male')}
              activeOpacity={0.8}
            >
              <Text style={styles.genderIcon}>👥</Text>
              <Text style={[
                styles.genderText,
                selectedGender === 'male' && styles.selectedMaleText,
              ]}>
                Boys PG/Hostels
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.genderButton,
                styles.femaleButton,
                selectedGender === 'female' && styles.selectedFemale,
              ]}
              onPress={() => handleGenderSelect('female')}
              activeOpacity={0.8}
            >
              <Text style={styles.genderIcon}>👩‍🎓</Text>
              <Text style={[
                styles.genderText,
                selectedGender === 'female' && styles.selectedFemaleText,
              ]}>
                Girls PG/Hostels
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.note}>
            You can change this preference anytime in settings
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary[600],
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.xxl,
    padding: SPACING.xl,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
    ...SHADOWS.xl,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  logoIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary[50],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  logoEmoji: {
    fontSize: 40,
  },
  logoText: {
    fontSize: FONT_SIZES.xxxl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.xl,
    lineHeight: 22,
  },
  selectionContainer: {
    width: '100%',
    marginBottom: SPACING.lg,
  },
  selectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  genderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: 2,
    marginBottom: SPACING.sm,
    ...SHADOWS.sm,
  },
  maleButton: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.gray200,
  },
  femaleButton: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.gray200,
  },
  selectedMale: {
    backgroundColor: '#EBF8FF',
    borderColor: '#3B82F6',
  },
  selectedFemale: {
    backgroundColor: '#FDF2F8',
    borderColor: '#EC4899',
  },
  genderIcon: {
    fontSize: FONT_SIZES.xl,
    marginRight: SPACING.sm,
  },
  genderText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '500',
    color: COLORS.text,
  },
  selectedMaleText: {
    color: '#1D4ED8',
    fontWeight: '600',
  },
  selectedFemaleText: {
    color: '#BE185D',
    fontWeight: '600',
  },
  note: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default LandingScreen;