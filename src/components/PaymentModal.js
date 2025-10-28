// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   Button,
//   Alert,
//   StyleSheet,
//   Modal,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
// } from 'react-native';
// import { useStripe, CardField } from '@stripe/stripe-react-native';

// export default function PaymentModal({ visible, clientSecret, onSuccess, onCancel }) {
//   const { confirmPayment } = useStripe();
//   const [cardDetails, setCardDetails] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handleConfirm = async () => {
//     if (!clientSecret) {
//       Alert.alert('Error', 'No client secret available');
//       return;
//     }

//     if (!cardDetails?.complete) {
//       Alert.alert('Incomplete card details', 'Please fill all fields before continuing.');
//       return;
//     }

//     setLoading(true);
//     try {
//       const result = await confirmPayment(clientSecret, {
//         paymentMethodType: 'Card', 
//         paymentMethodData: {
//           billingDetails: { name: 'Test User' },
//         },
//       });

//       console.log('🔍 Full confirmPayment result:', JSON.stringify(result, null, 2));

//       const { error, paymentIntent } = result;

//       if (error) {
//         if (paymentIntent?.lastPaymentError) {
//           console.log('❌ lastPaymentError:', JSON.stringify(paymentIntent.lastPaymentError, null, 2));
//         }
//         const details =
//           paymentIntent?.lastPaymentError?.message ||
//           error.localizedMessage ||
//           error.message;
//         Alert.alert('Payment failed', details || 'Unknown error');
//       } else if (paymentIntent) {
//         if (
//           paymentIntent.status === 'requires_capture' ||
//           paymentIntent.status === 'succeeded'
//         ) {
//           Alert.alert('Payment authorized', 'Payment will be captured when service is completed.');
//           onSuccess();
//         } else {
//           Alert.alert('Payment not authorized', `Status: ${paymentIntent.status}`);
//         }
//       }
//     } catch (err) {
//       console.log('⚠️ Exception during confirmPayment:', err);
//       Alert.alert('Error', String(err));
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Modal visible={!!visible} animationType="slide" transparent>
//       <KeyboardAvoidingView
//         style={{ flex: 1 }}
//         behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//       >
//         <View style={styles.overlay}>
//           <ScrollView contentContainerStyle={styles.container}>
//             <Text style={styles.heading}>Enter Card Details</Text>

//             <CardField
//               postalCodeEnabled={true}
//               placeholders={{
//                 number: '4242 4242 4242 4242',
//               }}
//               cardStyle={{
//                 backgroundColor: '#fff',
//                 borderColor: '#e2e8f0',
//                 borderWidth: 1,
//                 borderRadius: 8,
//               }}
//               style={styles.cardContainer}
//               onCardChange={(card) => setCardDetails(card)}
//             />

//             <View style={styles.buttons}>
//               <Button
//                 title={loading ? 'Processing...' : 'Authorize Card'}
//                 onPress={handleConfirm}
//                 disabled={loading}
//               />
//               <View style={{ height: 8 }} />
//               <Button title="Cancel" onPress={onCancel} color="#ff3b30" />
//             </View>
//           </ScrollView>
//         </View>
//       </KeyboardAvoidingView>
//     </Modal>
//   );
// }

// const styles = StyleSheet.create({
//   overlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.35)',
//     justifyContent: 'center',
//     padding: 20,
//   },
//   container: {
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     padding: 16,
//     elevation: 6,
//   },
//   heading: {
//     fontSize: 18,
//     fontWeight: '700',
//     marginBottom: 10,
//   },
//   cardContainer: {
//     height: 50,
//     marginVertical: 10,
//   },
//   buttons: {
//     marginTop: 16,
//   },
// });







import React, { useState } from 'react';
import {
  View,
  Text,
  Button,
  Alert,
  StyleSheet,
  Modal,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useStripe, CardField } from '@stripe/stripe-react-native';

export default function PaymentModal({ visible, clientSecret, onSuccess, onCancel }) {
  const { confirmPayment } = useStripe();
  const [cardDetails, setCardDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    try {
      console.log('💳 Starting handleConfirm()');
      console.log('🔐 Client Secret:', clientSecret);
      console.log('📦 Card Details:', cardDetails);
  
      if (!cardDetails?.complete) {
        Alert.alert('Invalid Card', 'Please complete your card details.');
        return;
      }
  
      console.log('🚀 Calling confirmPayment...');
  
      const { error, paymentIntent } = await confirmPayment(clientSecret, {
        paymentMethodType: 'Card',
        paymentMethodData: {
          billingDetails: {
            name: 'Test User',
            email: 'test@example.com',
            address: {
              postalCode: cardDetails.postalCode,
            },
          },
        },
      });
  
      console.log('🔍 Full confirmPayment result:', { error, paymentIntent });
  
      if (error) {
        console.log('❌ Stripe error object:', error);
        Alert.alert('Payment Failed', error.message);
      } else if (paymentIntent) {
        console.log('✅ PaymentIntent status:', paymentIntent.status);
        if (paymentIntent.status === 'requires_capture') {
          Alert.alert('Authorized', 'Payment authorized successfully!');
        } else if (paymentIntent.status === 'succeeded') {
          Alert.alert('Success', 'Payment succeeded!');
        }
      }
    } catch (err) {
      console.error('❌ Exception in handleConfirm:', err);
      Alert.alert('Unexpected Error', err.message);
    }
  };

  return (
    <Modal visible={!!visible} animationType="slide" transparent>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.overlay}>
          <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.heading}>Enter Card Details</Text>

            <CardField
              postalCodeEnabled={true}
              placeholders={{
                number: '4242 4242 4242 4242',
              }}
              cardStyle={{
                backgroundColor: '#fff',
                borderColor: '#e2e8f0',
                borderWidth: 1,
                borderRadius: 8,
              }}
              style={styles.cardContainer}
              onCardChange={(card) => {
                console.log('🧾 Card changed:', card);
                setCardDetails(card);
              }}
            />

            <View style={styles.buttons}>
              <Button
                title={loading ? 'Processing...' : 'Authorize Card'}
                onPress={handleConfirm}
                disabled={loading}
              />
              <View style={{ height: 8 }} />
              <Button title="Cancel" onPress={onCancel} color="#ff3b30" />
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    padding: 20,
  },
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 6,
  },
  heading: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  cardContainer: {
    height: 50,
    marginVertical: 10,
  },
  buttons: {
    marginTop: 16,
  },
});
