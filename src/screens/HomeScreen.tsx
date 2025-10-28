import React, { useEffect, useRef, useState } from 'react';
import { 
  View, Text, StyleSheet, TouchableOpacity, Alert, Image, Modal 
} from 'react-native';
import Swiper from 'react-native-deck-swiper';
import { getJSON, saveJSON, STORAGE_KEYS } from '../utils/storage';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const ProfileModal = ({ visible, onClose, user, onLogout }: any) => (
  <Modal
    visible={visible}
    transparent
    animationType="slide"
    onRequestClose={onClose}
  >
    <View style={modalStyles.overlay}>
      <View style={modalStyles.container}>

        {user?.avatar ? (
          <Image source={{ uri: user.avatar }} style={modalStyles.avatar} />
        ) : (
          <View style={modalStyles.avatarPlaceholder}>
            <Text style={modalStyles.avatarPlaceholderText}>
              {user.name ? user.name.charAt(0) : 'U'}
            </Text>
          </View>
        )}

        <Text style={modalStyles.title}>Profile</Text>

        {user && (
          <>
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

export default function HomeScreen({ navigation }: any) {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [profileVisible, setProfileVisible] = useState(false);
  const [user, setUser] = useState<any>(null);
  const swiperRef = useRef<any>(null);

  useEffect(() => {
    loadUsers();
    loadLoggedInUser();
  }, []);

  const loadLoggedInUser = async () => {
    const sessionUser = await getJSON(STORAGE_KEYS.SESSION, null);
    if (sessionUser) setUser(sessionUser);
  };

  const loadUsers = async () => {
    setLoading(true);
    try {
      const resp = await fetch('https://dummyjson.com/users');
      const json = await resp.json();
      const list = Array.isArray(json) ? json : (json.users || []);
      setUsers(list);
    } catch (e) {
      Alert.alert('Error', 'Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const onSwiped = async (index: number, dir: 'left'|'right') => {
    const item = users[index];
    if (!item) return;
    const key = dir === 'right' ? STORAGE_KEYS.ACCEPTED : STORAGE_KEYS.REJECTED;
    const cur = await getJSON(key, []);
    cur.unshift(item);
    await saveJSON(key, cur);
  };

  const logout = async () => {
    await saveJSON(STORAGE_KEYS.SESSION, null);
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setProfileVisible(true)} style={styles.iconBtn}>
          <Text style={styles.iconText}>👤</Text>
        </TouchableOpacity>

        <Text style={styles.title}>💖 DatingApp</Text>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Accepted')}>
            <Text style={styles.iconText}>❤️</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Rejected')}>
            <Text style={styles.iconText}>❌</Text>
          </TouchableOpacity>
        </View>
      </View>


      {users.length > 0 ? (
        <Swiper
          ref={swiperRef}
          cards={users}
          stackSize={2}
          cardVerticalMargin={hp('20%')}
          backgroundColor="transparent"
          animateCardOpacity
          renderCard={(card) => (
            <View style={styles.card}>
              <Image
                source={{ uri: card.image }}
                style={styles.cardImage}
                resizeMode="cover"
              />
              <View style={styles.infoBox}>
                <Text style={styles.name}>
                  {card.firstName} {card.lastName}, {card.age}
                </Text>
                <Text style={styles.location}>📍 {card.address?.city}, {card.address?.state}</Text>
                <Text style={styles.about}>🎓 {card.university || 'Unknown University'}</Text>
                <Text style={styles.about}>💼 {card.company?.title} at {card.company?.name}</Text>
              </View>
            </View>
          )}
          onSwipedLeft={(idx) => onSwiped(idx, 'left')}
          onSwipedRight={(idx) => onSwiped(idx, 'right')}
          overlayLabels={{
            left: {
              title: 'DISLIKE',
              style: {
                label: {
                  backgroundColor: 'red',
                  color: 'white',
                  fontSize: hp('3%'),
                  fontWeight: '800',
                  padding: wp('2%'),
                  borderRadius: wp('2%'),
                },
                wrapper: {
                  flexDirection: 'column',
                  alignItems: 'flex-end',
                  justifyContent: 'flex-start',
                  marginTop: hp('5%'),
                  marginLeft: wp('5%'),
                },
              },
            },
            right: {
              title: 'LIKE',
              style: {
                label: {
                  backgroundColor: 'green',
                  color: 'white',
                  fontSize: hp('3%'),
                  fontWeight: '800',
                  padding: wp('2%'),
                  borderRadius: wp('2%'),
                },
                wrapper: {
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  justifyContent: 'flex-start',
                  marginTop: hp('5%'),
                  marginLeft: wp('5%'),
                },
              },
            },
          }}
          animateOverlayLabelsOpacity
          animateCardOpacity
        />
      ) : (
        <View style={{ padding: wp('5%') }}>
          <Text>{loading ? 'Loading...' : 'No users'}</Text>
        </View>
      )}

      {user && (
        <ProfileModal
          visible={profileVisible}
          onClose={() => setProfileVisible(false)}
          user={user}
          onLogout={logout}
        />
      )}
    </View>
  );
}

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
  avatar: {
    width: wp('25%'),
    height: wp('25%'),
    borderRadius: wp('12.5%'),
    marginBottom: hp('2%'),
  },
  avatarPlaceholder: {
    width: wp('25%'),
    height: wp('25%'),
    borderRadius: wp('12.5%'),
    backgroundColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp('2%'),
  },
  avatarPlaceholderText: {
    fontSize: hp('3%'),
    color: '#fff',
    fontWeight: '700',
  },
  title: {
    fontSize: hp('3%'),
    fontWeight: '700',
    marginBottom: hp('1.5%'),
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

const styles = StyleSheet.create({
  header: { 
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wp('4%'), 
    paddingVertical: hp('1.5%'),
    backgroundColor: '#fff',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  container : {
    flex: 1,
    paddingTop: wp('8%'),
  },
  title: { 
    fontSize: hp('3%'), 
    fontWeight: '800', 
    color: '#E91E63',
    textAlign: 'center',
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  iconBtn: {
    marginLeft: wp('3%'),
    backgroundColor: '#f5f5f5',
    padding: wp('2.5%'),
    borderRadius: wp('8%'),
    elevation: 2,
  },
  iconText: {
    fontSize: hp('2.5%'),
  },
  card: {
    flex: 0.75,
    borderRadius: wp('5%'),
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    marginHorizontal: wp('5%'),
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  infoBox: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: hp('2%'),
    backgroundColor: 'rgba(0,0,0,0.55)',
    borderTopLeftRadius: wp('5%'),
    borderTopRightRadius: wp('5%'),
  },
  name: {
    fontSize: hp('2.6%'),
    fontWeight: '700',
    color: '#fff',
  },
  location: {
    fontSize: hp('2%'),
    color: '#eee',
    marginTop: hp('0.5%'),
  },
  about: {
    fontSize: hp('1.9%'),
    color: '#ddd',
    marginTop: hp('0.3%'),
  },
});
