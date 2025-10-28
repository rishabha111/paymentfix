import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';

export default function StatusModal({ visible, status, booking, onComplete, onClose }) {
  if (!visible) return null;

  const renderContent = () => {
    switch (status) {
      case 'holding':
        return (
          <>
            <ActivityIndicator size="large" color="#007aff" />
            <Text style={styles.text}>Authorizing payment for ${booking.price}...</Text>
          </>
        );

      case 'inProgress':
        return (
          <>
            <Text style={styles.text}>Service in progress...</Text>
            <TouchableOpacity style={styles.completeBtn} onPress={onComplete}>
              <Text style={styles.btnText}>Mark as Done</Text>
            </TouchableOpacity>
          </>
        );

      case 'done':
        const commission = (booking.price * 0.1).toFixed(2);
        const provider = (booking.price - commission).toFixed(2);
        return (
          <>
            <Text style={styles.text}>✅ Payment Captured Successfully!</Text>
            <Text style={styles.text}>Provider Received: ${provider}</Text>
            <Text style={styles.text}>Platform Commission: ${commission}</Text>
            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <Text style={styles.btnText}>Close</Text>
            </TouchableOpacity>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modal}>{renderContent()}</View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 20,
    width: '80%',
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    marginVertical: 8,
  },
  completeBtn: {
    backgroundColor: '#34c759',
    padding: 10,
    borderRadius: 10,
    marginTop: 16,
  },
  closeBtn: {
    backgroundColor: '#007aff',
    padding: 10,
    borderRadius: 10,
    marginTop: 16,
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
  },
});
