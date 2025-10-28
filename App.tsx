
import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert,Platform } from 'react-native';
import { StripeProvider } from '@stripe/stripe-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ServiceCard from './src/components/ServiceCard';
import PaymentModal from './src/components/PaymentModal';


let BACKEND_URL = '';

if (Platform.OS === 'ios') {
  BACKEND_URL = 'http://localhost:4242'; // iOS simulator
} else if (Platform.OS === 'android') {
  BACKEND_URL = 'http://10.0.2.2:4242'; // Android emulator
}
const STRIPE_PUBLISHABLE_KEY = 'pk_test_51PAM9fSEX84BngO5X4SAgP2LRWAHOybTxNMEmASmTVNXKVJHv8TzrW5B219cuaJk9HAa0KvHGFCb97yUV0Oz4i9J00Up9mt0JE';

type Service = { duration: number; price: number; orderId: string };

export default function App() {
  const [booking, setBooking] = useState<Service | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [clientSecret, setClientSecret] = useState(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'holding' | 'inProgress' | 'done'

  // 1️⃣ Start booking → create PaymentIntent (authorize)
  const startBooking = async (service: { duration: number; price: number }) => {
    const orderId = `order_${Date.now()}`;
    try {
      setStatus('holding');
      const resp = await fetch(`${BACKEND_URL}/create-payment-intent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amountCents: Math.round(service.price * 100),
          currency: 'usd',
          orderId,
          testMode: true,
        }),
      });
      const data: { clientSecret?: string; error?: string; status?: string; alreadyAuthorized?: boolean } = await resp.json();
      if (!data.clientSecret) throw new Error(data.error || 'No clientSecret returned');

      setBooking({ ...service, orderId });
      setClientSecret(data.clientSecret);
      // If server already confirmed (test mode), skip modal
      if (data.alreadyAuthorized) {
        onPaymentSuccess();
      } else {
        setShowPayment(true);
      }
    } catch (err) {
      console.error('create-payment-intent error', err);
      Alert.alert('Payment initialization failed', (err as any)?.message || String(err));
      setStatus('idle');
    }
  };

  // 2️⃣ Payment authorized successfully
  const onPaymentSuccess = () => {
    setShowPayment(false);
    setStatus('holding'); // funds authorized, service not done yet
  };

  // 3️⃣ Capture payment when service completed
  const onServiceComplete = async () => {
    if (!booking) return;
    setStatus('inProgress'); // capturing
    try {
      const resp = await fetch(`${BACKEND_URL}/capture-payment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: booking.orderId }),
      });
      const data = await resp.json();
      if (data.ok) {
        setStatus('done');
        Alert.alert('Success', 'Payment captured and provider paid (demo).');
      } else {
        throw new Error(data.error || 'capture failed');
      }
    } catch (err) {
      console.error('capture error', err);
      Alert.alert('Capture failed', (err as any)?.message || String(err));
      setStatus('holding'); // still authorized
    }
  };

  // 4️⃣ Cancel booking (optional)
  const cancelBooking = async () => {
    if (!booking) return;
    try {
      await fetch(`${BACKEND_URL}/cancel-authorization`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: booking.orderId }),
      });
      reset();
      Alert.alert('Booking cancelled', 'Authorization cancelled.');
    } catch (err) {
      Alert.alert('Cancel failed', String(err));
    }
  };

  const reset = () => {
    setBooking(null);
    setClientSecret(null);
    setStatus('idle');
    setShowPayment(false);
  };

  return (
    <StripeProvider publishableKey={STRIPE_PUBLISHABLE_KEY} urlScheme="machintest">
      <SafeAreaView style={styles.container}>
        <Text style={styles.heading}>Book a Service (Stripe Demo)</Text>

        {!booking && (
          <View style={styles.list}>
            <ServiceCard title="1 Hour Cleaning" price="$10" onBook={() => startBooking({ duration: 1, price: 10 })} />
            <ServiceCard title="2 Hour Cleaning" price="$18" onBook={() => startBooking({ duration: 2, price: 18 })} />
          </View>
        )}

        {booking && (
          <View style={{ marginTop: 24, width: '100%' }}>
            <Text style={{ fontSize: 16, marginBottom: 8 }}>
              Booking: {booking.duration} hour(s) — ${booking.price}
            </Text>
            <Text style={{ color: '#666', marginBottom: 6 }}>Status: {status}</Text>

            {status === 'holding' && (
              <Text style={styles.cancelButton} onPress={cancelBooking}>
                Cancel Booking
              </Text>
            )}

            {status === 'inProgress' && (
              <Text style={styles.completeButton} onPress={onServiceComplete}>
                Mark Service Done & Capture Payment
              </Text>
            )}

            {status === 'done' && (
              <Text style={styles.closeButton} onPress={reset}>
                Close
              </Text>
            )}
          </View>
        )}

        <PaymentModal
          visible={showPayment}
          clientSecret={clientSecret}
          onSuccess={onPaymentSuccess}
          onCancel={() => {
            setShowPayment(false);
            setStatus('idle');
          }}
        />
      </SafeAreaView>
    </StripeProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 20, backgroundColor: '#f9fafb' },
  heading: { fontSize: 22, fontWeight: '700', marginTop: 12 },
  list: { width: '100%', marginTop: 20, gap: 12 },

  completeButton: {
    backgroundColor: '#6C5DD3', // deep purple
    color: '#ffffff',
    padding: 12,
    borderRadius: 10,
    textAlign: 'center',
    fontWeight: '600',
  },
  cancelButton: {
    backgroundColor: '#FF6D60', // coral
    color: '#ffffff',
    padding: 12,
    borderRadius: 10,
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 8,
  },
  closeButton: {
    backgroundColor: '#4BC0C8', // teal colour
    color: '#ffffff',
    padding: 12,
    borderRadius: 10,
    textAlign: 'center',
    fontWeight: '600',
  },
});

