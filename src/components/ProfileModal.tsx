import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

interface ProfileModalProps {
  visible: boolean;
  onClose: () => void;
  onLogout: () => void;
  user: { name: string; email: string };
}

const ProfileModal: React.FC<ProfileModalProps> = ({ visible, onClose, onLogout, user }) => {

  return (
    <Modal
    visible={visible}
    transparent
    animationType="slide"
    onRequestClose={onClose}
  >
    <View style={modalStyles.overlay}>
      <View style={modalStyles.container}>
        <Text style={modalStyles.title}>Profile</Text>
        {user && (
          <>
            <Text style={modalStyles.info}>Name: {user.name}</Text>
            <Text style={modalStyles.info}>Email: {user.email}</Text>
          </>
        )}

        <TouchableOpacity onPress={onLogout} style={modalStyles.logoutBtn}>
          <Text style={modalStyles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onClose} style={modalStyles.closeBtn}>
          <Text style={modalStyles.closeText}>Close</Text>
        </TouchableOpacity>
      </View>
    </View>
  </Modal>
  );
};

export default ProfileModal;

const modalStyles = StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.6)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    container: {
      width: wp('80%'),
      backgroundColor: '#fff',
      borderRadius: wp('4%'),
      padding: wp('5%'),
      alignItems: 'center',
    },
    title: {
      fontSize: hp('3%'),
      fontWeight: '700',
      marginBottom: hp('2%'),
    },
    info: {
      fontSize: hp('2%'),
      marginVertical: hp('0.5%'),
    },
    logoutBtn: {
      marginTop: hp('2%'),
      backgroundColor: '#E91E63',
      paddingVertical: hp('1%'),
      paddingHorizontal: wp('5%'),
      borderRadius: wp('3%'),
    },
    logoutText: {
      color: '#fff',
      fontWeight: '600',
      fontSize: hp('2%'),
    },
    closeBtn: {
      marginTop: hp('1.5%'),
      backgroundColor: '#aaa',
      paddingVertical: hp('1%'),
      paddingHorizontal: wp('5%'),
      borderRadius: wp('3%'),
    },
    closeText: { color: '#fff', fontWeight: '600', fontSize: hp('2%') },
  });