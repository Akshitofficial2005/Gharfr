import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import PGCard from '../../components/PGCard';
import Button from '../../components/Button';
import { testAPIConnection } from '../../utils/apiTest';

interface HomeScreenProps {
  navigation: any;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredPGs, setFeaturedPGs] = useState([]);

  useEffect(() => {
    testAPIConnection();
    loadFeaturedPGs();
  }, []);

  const loadFeaturedPGs = () => {
    // Mock data matching website structure
    const mockPGs = [
      {
        id: '1',
        name: 'Sunrise PG',
        location: {
          address: 'Sector 15',
          city: 'Gurgaon',
        },
        images: ['https://via.placeholder.com/300x200'],
        rating: 4.5,
        reviewCount: 120,
        roomTypes: [
          { price: 12000, availableRooms: 5 },
          { price: 15000, availableRooms: 3 },
        ],
        amenities: {
          wifi: true,
          parking: true,
          food: true,
          gym: false,
          security: true,
          powerBackup: true,
        },
      },
      {
        id: '2',
        name: 'Green Valley PG',
        location: {
          address: 'Koramangala',
          city: 'Bangalore',
        },
        images: ['https://via.placeholder.com/300x200'],
        rating: 4.2,
        reviewCount: 85,
        roomTypes: [
          { price: 15000, availableRooms: 2 },
          { price: 18000, availableRooms: 4 },
        ],
        amenities: {
          wifi: true,
          parking: false,
          food: true,
          gym: true,
          security: true,
          powerBackup: true,
        },
      },
    ];
    setFeaturedPGs(mockPGs);
  };

  const handleSearch = () => {
    navigation.navigate('Search', { query: searchQuery });
  };

  const handlePGPress = (pgId: string) => {
    navigation.navigate('PGDetails', { pgId });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoIcon}>🏠</Text>
            <Text style={styles.logoText}>Ghar</Text>
          </View>
          <Text style={styles.welcomeText}>Find Your Perfect PG</Text>
        </View>
      </View>

      {/* Search Section */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search by location, PG name..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
          />
          <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
            <Text style={styles.searchButtonText}>🔍</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.quickFilters}>
          <TouchableOpacity style={styles.filterChip}>
            <Text style={styles.filterChipText}>Near Me</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterChip}>
            <Text style={styles.filterChipText}>Under ₹15k</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterChip}>
            <Text style={styles.filterChipText}>With Food</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Featured PGs */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured PGs</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Search')}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        
        {featuredPGs.map((pg) => (
          <PGCard
            key={pg.id}
            pg={pg}
            onPress={() => handlePGPress(pg.id)}
          />
        ))}
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionIcon}>📍</Text>
            <Text style={styles.actionTitle}>Find Nearby</Text>
            <Text style={styles.actionSubtitle}>PGs near your location</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionIcon}>💰</Text>
            <Text style={styles.actionTitle}>Budget Friendly</Text>
            <Text style={styles.actionSubtitle}>Under ₹10,000</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary[600],
    paddingTop: 50,
    paddingBottom: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  headerContent: {
    alignItems: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  logoIcon: {
    fontSize: FONT_SIZES.xxxl,
    marginRight: SPACING.xs,
  },
  logoText: {
    fontSize: FONT_SIZES.xxxl,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  welcomeText: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.white,
    opacity: 0.9,
  },
  searchSection: {
    padding: SPACING.lg,
    backgroundColor: COLORS.white,
    marginTop: -SPACING.lg,
    marginHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.xl,
    ...SHADOWS.lg,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  searchInput: {
    flex: 1,
    backgroundColor: COLORS.gray50,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.lg,
    fontSize: FONT_SIZES.md,
    marginRight: SPACING.sm,
  },
  searchButton: {
    backgroundColor: COLORS.primary[600],
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchButtonText: {
    fontSize: FONT_SIZES.lg,
  },
  quickFilters: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  filterChip: {
    backgroundColor: COLORS.primary[50],
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.primary[200],
  },
  filterChipText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary[700],
    fontWeight: '500',
  },
  section: {
    padding: SPACING.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  seeAllText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.primary[600],
    fontWeight: '500',
  },
  quickActions: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  actionCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    ...SHADOWS.sm,
  },
  actionIcon: {
    fontSize: FONT_SIZES.xxxl,
    marginBottom: SPACING.xs,
  },
  actionTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  bottomSpacing: {
    height: SPACING.xl,
  },
});

export default HomeScreen;