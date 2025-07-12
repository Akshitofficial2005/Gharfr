import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { COLORS } from '../../constants/theme';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Card from '../../components/Card';
import LoadingSpinner from '../../components/LoadingSpinner';
import { paymentService } from '../../services/paymentService';
import { apiService } from '../../services/apiService';

interface BookingScreenProps {
  route: { params: { pgId: string; pgName: string; price: number } };
  navigation: any;
}

const BookingScreen: React.FC<BookingScreenProps> = ({ route, navigation }) => {
  const { pgId, pgName, price } = route.params;
  const [startDate, setStartDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [bookingDetails, setBookingDetails] = useState({
    duration: '1',
    securityDeposit: price,
    totalAmount: price + price, // Monthly rent + security
  });

  const handleBooking = async () => {
    if (!startDate) {
      Alert.alert('Error', 'Please select a start date');
      return;
    }

    setLoading(true);
    try {
      // Create booking
      const booking = await apiService.createBooking(pgId, startDate);
      
      // Initiate payment
      const paymentResult = await paymentService.initiatePayment({
        amount: bookingDetails.totalAmount,
        currency: 'INR',
        description: `Booking for ${pgName}`,
        bookingId: booking.id,
      });

      // Verify payment
      const isVerified = await paymentService.verifyPayment(
        paymentResult.paymentId,
        paymentResult.signature
      );

      if (isVerified) {
        paymentService.showPaymentSuccess();
        navigation.navigate('Bookings');
      } else {
        paymentService.showPaymentError('Payment verification failed');
      }
    } catch (error: any) {
      paymentService.showPaymentError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.pgCard}>
        <Text style={styles.pgName}>{pgName}</Text>
        <Text style={styles.price}>₹{price}/month</Text>
      </Card>

      <Card style={styles.bookingForm}>
        <Text style={styles.sectionTitle}>Booking Details</Text>
        
        <Input
          label="Start Date (YYYY-MM-DD)"
          value={startDate}
          onChangeText={setStartDate}
          placeholder="2024-01-01"
        />
        
        <Input
          label="Duration (months)"
          value={bookingDetails.duration}
          onChangeText={(value) => setBookingDetails(prev => ({ ...prev, duration: value }))}
          keyboardType="numeric"
        />
      </Card>

      <Card style={styles.summaryCard}>
        <Text style={styles.sectionTitle}>Payment Summary</Text>
        <View style={styles.summaryRow}>
          <Text>Monthly Rent:</Text>
          <Text>₹{price}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text>Security Deposit:</Text>
          <Text>₹{bookingDetails.securityDeposit}</Text>
        </View>
        <View style={[styles.summaryRow, styles.totalRow]}>
          <Text style={styles.totalText}>Total Amount:</Text>
          <Text style={styles.totalText}>₹{bookingDetails.totalAmount}</Text>
        </View>
      </Card>

      <Button
        title="Book Now & Pay"
        onPress={handleBooking}
        style={styles.bookButton}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16,
  },
  pgCard: {
    marginBottom: 16,
    alignItems: 'center',
  },
  pgName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  price: {
    fontSize: 18,
    color: COLORS.primary,
    fontWeight: '600',
  },
  bookingForm: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 16,
  },
  summaryCard: {
    marginBottom: 24,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 8,
    marginTop: 8,
  },
  totalText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  bookButton: {
    marginBottom: 32,
  },
});

export default BookingScreen;