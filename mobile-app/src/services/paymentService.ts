import { Alert } from 'react-native';
import { apiService } from './apiService';

interface PaymentOptions {
  amount: number;
  currency: string;
  description: string;
  bookingId: string;
}

class PaymentService {
  async initiatePayment(options: PaymentOptions) {
    try {
      const { amount, currency, description, bookingId } = options;
      
      // Create payment order
      const orderResponse = await apiService.createPayment(bookingId, amount);
      
      // Mock payment gateway integration
      const paymentData = {
        key: 'your_razorpay_key_here',
        amount: amount * 100, // Convert to paise
        currency,
        name: 'Ghar PG',
        description,
        order_id: orderResponse.orderId,
        prefill: {
          email: 'user@example.com',
          contact: '9999999999',
        },
        theme: {
          color: '#007AFF',
        },
      };

      // In a real app, you would use RazorPay SDK here
      return this.processPayment(paymentData);
    } catch (error) {
      throw error;
    }
  }

  private async processPayment(paymentData: any) {
    return new Promise((resolve, reject) => {
      // Mock payment processing
      setTimeout(() => {
        const success = Math.random() > 0.2; // 80% success rate for demo
        
        if (success) {
          resolve({
            paymentId: 'pay_' + Date.now(),
            orderId: paymentData.order_id,
            signature: 'mock_signature_' + Date.now(),
          });
        } else {
          reject(new Error('Payment failed'));
        }
      }, 2000);
    });
  }

  async verifyPayment(paymentId: string, signature: string) {
    try {
      const response = await apiService.verifyPayment(paymentId, signature);
      return response.success;
    } catch (error) {
      throw error;
    }
  }

  showPaymentSuccess() {
    Alert.alert(
      'Payment Successful',
      'Your booking has been confirmed!',
      [{ text: 'OK' }]
    );
  }

  showPaymentError(error: string) {
    Alert.alert(
      'Payment Failed',
      error || 'Something went wrong. Please try again.',
      [{ text: 'OK' }]
    );
  }
}

export const paymentService = new PaymentService();