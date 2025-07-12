import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

const COLORS = {
  primary: '#007AFF',
  white: '#FFFFFF',
  background: '#F8F9FA',
  text: '#1C1C1E',
  gray600: '#8E8E93',
  border: '#E5E5EA',
};

// Simple Tab Component for Web
const TabButton = ({ title, active, onPress }: { title: string; active: boolean; onPress: () => void }) => (
  <TouchableOpacity
    style={[styles.tabButton, active && styles.activeTab]}
    onPress={onPress}
  >
    <Text style={[styles.tabText, active && styles.activeTabText]}>{title}</Text>
  </TouchableOpacity>
);

// Simple Screens
const HomeScreen = () => (
  <ScrollView style={styles.screen}>
    <View style={styles.header}>
      <Text style={styles.headerTitle}>🏠 Ghar PG</Text>
      <Text style={styles.headerSubtitle}>Find Your Perfect PG</Text>
    </View>
    
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Welcome to Ghar PG!</Text>
      <Text style={styles.cardText}>
        Your one-stop solution for finding the perfect paying guest accommodation.
      </Text>
    </View>

    <View style={styles.card}>
      <Text style={styles.cardTitle}>Featured PGs</Text>
      <View style={styles.pgItem}>
        <Text style={styles.pgName}>Sunrise PG</Text>
        <Text style={styles.pgLocation}>Sector 15, Gurgaon</Text>
        <Text style={styles.pgPrice}>₹12,000/month</Text>
      </View>
      <View style={styles.pgItem}>
        <Text style={styles.pgName}>Green Valley PG</Text>
        <Text style={styles.pgLocation}>Koramangala, Bangalore</Text>
        <Text style={styles.pgPrice}>₹15,000/month</Text>
      </View>
    </View>
  </ScrollView>
);

const SearchScreen = () => (
  <ScrollView style={styles.screen}>
    <View style={styles.header}>
      <Text style={styles.headerTitle}>🔍 Search PGs</Text>
    </View>
    
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Search Filters</Text>
      <Text style={styles.cardText}>• Location: Any</Text>
      <Text style={styles.cardText}>• Price Range: ₹10,000 - ₹20,000</Text>
      <Text style={styles.cardText}>• Gender: Any</Text>
    </View>

    <View style={styles.card}>
      <Text style={styles.cardTitle}>Search Results</Text>
      <View style={styles.pgItem}>
        <Text style={styles.pgName}>Modern PG</Text>
        <Text style={styles.pgLocation}>Whitefield, Bangalore</Text>
        <Text style={styles.pgPrice}>₹18,000/month</Text>
      </View>
    </View>
  </ScrollView>
);

const BookingsScreen = () => (
  <ScrollView style={styles.screen}>
    <View style={styles.header}>
      <Text style={styles.headerTitle}>📅 My Bookings</Text>
    </View>
    
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Current Booking</Text>
      <View style={styles.pgItem}>
        <Text style={styles.pgName}>Sunrise PG</Text>
        <Text style={styles.pgLocation}>Sector 15, Gurgaon</Text>
        <Text style={styles.pgPrice}>Status: Active</Text>
      </View>
    </View>
  </ScrollView>
);

const ProfileScreen = () => (
  <ScrollView style={styles.screen}>
    <View style={styles.header}>
      <Text style={styles.headerTitle}>👤 Profile</Text>
    </View>
    
    <View style={styles.card}>
      <Text style={styles.cardTitle}>User Information</Text>
      <Text style={styles.cardText}>Name: John Doe</Text>
      <Text style={styles.cardText}>Email: john@example.com</Text>
      <Text style={styles.cardText}>Phone: +91 9876543210</Text>
    </View>

    <View style={styles.card}>
      <Text style={styles.cardTitle}>Settings</Text>
      <Text style={styles.cardText}>• Notifications</Text>
      <Text style={styles.cardText}>• Privacy</Text>
      <Text style={styles.cardText}>• Help & Support</Text>
    </View>
  </ScrollView>
);

const App = () => {
  const [activeTab, setActiveTab] = useState('Home');

  const renderScreen = () => {
    switch (activeTab) {
      case 'Home': return <HomeScreen />;
      case 'Search': return <SearchScreen />;
      case 'Bookings': return <BookingsScreen />;
      case 'Profile': return <ProfileScreen />;
      default: return <HomeScreen />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {renderScreen()}
      </View>
      
      <View style={styles.tabBar}>
        <TabButton title="Home" active={activeTab === 'Home'} onPress={() => setActiveTab('Home')} />
        <TabButton title="Search" active={activeTab === 'Search'} onPress={() => setActiveTab('Search')} />
        <TabButton title="Bookings" active={activeTab === 'Bookings'} onPress={() => setActiveTab('Bookings')} />
        <TabButton title="Profile" active={activeTab === 'Profile'} onPress={() => setActiveTab('Profile')} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
  },
  screen: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 24,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: COLORS.gray600,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 12,
  },
  cardText: {
    fontSize: 14,
    color: COLORS.gray600,
    marginBottom: 4,
  },
  pgItem: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 12,
    marginBottom: 12,
  },
  pgName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  pgLocation: {
    fontSize: 14,
    color: COLORS.gray600,
    marginBottom: 4,
  },
  pgPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingVertical: 8,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },
  activeTab: {
    backgroundColor: COLORS.primary + '20',
  },
  tabText: {
    fontSize: 14,
    color: COLORS.gray600,
  },
  activeTabText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
});

export default App;