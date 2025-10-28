// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Alert,
//   TouchableOpacity,
//   Dimensions,
// } from 'react-native';
// import Input from '../components/Input';
// import Button from '../components/Button';
// import { getJSON, saveJSON, STORAGE_KEYS } from '../utils/storage';
// // import Icon from 'react-native-vector-icons/Ionicons';
// import EvilIcons from 'react-native-vector-icons/EvilIcons';

// import AntDesign from 'react-native-vector-icons/AntDesign';

// import Entypo from 'react-native-vector-icons/Entypo';

// const { width, height } = Dimensions.get('window');

// const wp = (percentage: string | number) => {
//   const value =
//     typeof percentage === 'string' ? parseFloat(percentage) : percentage;
//   return (width * value) / 100;
// };

// const hp = (percentage: string | number) => {
//   const value =
//     typeof percentage === 'string' ? parseFloat(percentage) : percentage;
//   return (height * value) / 100;
// };

// export default function LoginScreen({ navigation }: any) {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);

//   const handleLogin = async () => {
//     console.log('Login pressed', { email, password });
//     debugger;
//     if (!email || !password) {
//       Alert.alert('Validation', 'Email and password required');
//       return;
//     }

//     try {
//       const users = await getJSON(STORAGE_KEYS.USERS, []);
//       const found = users.find(
//         (u: any) => u.email === email && u.password === password,
//       );
//       if (!found) {
//         Alert.alert('Login failed', 'Invalid credentials');
//         return;
//       }

//       await saveJSON(STORAGE_KEYS.SESSION, { email });
//       navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
//     } catch (error) {
//       console.error('Login error:', error);
//       Alert.alert('Error', 'Something went wrong during login');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Login</Text>

//       <Input
//         label="Email"
//         value={email}
//         onChangeText={setEmail}
//         placeholder="you@mail.com"
//         containerStyle={{ marginBottom: hp('2%') }}
//       />

//       <View style={{ position: 'relative', marginBottom: hp('2%') }}>
//         <Input
//           label="Password"
//           value={password}
//           onChangeText={setPassword}
//           placeholder="min 8 chars"
//           secure={!showPassword}
//         />
//         <TouchableOpacity
//           style={styles.eyeIcon}
//           onPress={() => setShowPassword(!showPassword)}
//         >
//           <AntDesign 
//       name={showPassword ? 'eye-off' : 'eye'}
//       size={wp('6%')}
//       color="#555"
//     />
//         </TouchableOpacity>
//       </View>

//       <Button
//         title="Login"
//         onPress={handleLogin}
//         containerStyle={{ marginBottom: hp('2%') }}
//       />
//       <Button
//         title="Create account"
//         onPress={() => navigation.navigate('Signup')}
//         containerStyle={{ marginBottom: hp('1%') }}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     paddingHorizontal: wp('5%'),
//     justifyContent: 'center',
//   },
//   title: {
//     fontSize: wp('6%'),
//     fontWeight: '800',
//     marginBottom: hp('4%'),
//     textAlign: 'center',
//   },
//   eyeIcon: {
//     position: 'absolute',
//     right: wp('3%'),
//     top: hp('3.5%'),
//   },
// });



import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Input from '../components/Input';
import Button from '../components/Button';
import { getJSON, saveJSON, STORAGE_KEYS } from '../utils/storage';
import AntDesign from 'react-native-vector-icons/AntDesign';

const { width, height } = Dimensions.get('window');

const wp = (percentage: string | number) => {
  const value =
    typeof percentage === 'string' ? parseFloat(percentage) : percentage;
  return (width * value) / 100;
};

const hp = (percentage: string | number) => {
  const value =
    typeof percentage === 'string' ? parseFloat(percentage) : percentage;
  return (height * value) / 100;
};

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    console.log('Login pressed', { email, password });
    debugger;
    if (!email || !password) {
      Alert.alert('Validation', 'Email and password required');
      return;
    }

    try {
      const users = await getJSON(STORAGE_KEYS.USERS, []);
      const found = users.find(
        (u: any) => u.email === email && u.password === password,
      );
      if (!found) {
        Alert.alert('Login failed', 'Invalid credentials');
        return;
      }

      await saveJSON(STORAGE_KEYS.SESSION, { email });
      navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Error', 'Something went wrong during login');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      {/* Email input */}
      <Input
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="you@mail.com"
        containerStyle={{ marginBottom: hp('2%') }}
        keyboardType="email-address"    // ✅ better keyboard
        textAlign="left"
      />

      {/* Password input */}
      <View style={{ position: 'relative', marginBottom: hp('2%') }}>
        <Input
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="min 8 chars"
          secure={!showPassword}
          textAlign="left"              // ✅ force dots/text start at left
        />
        <TouchableOpacity
          style={styles.eyeIcon}
          onPress={() => setShowPassword(!showPassword)}
        >
          <AntDesign
            name={showPassword ? 'eye-off' : 'eye'}
            size={wp('6%')}
            color="#555"
          />
        </TouchableOpacity>
      </View>

      {/* Buttons */}
      <Button
        title="Login"
        onPress={handleLogin}
        containerStyle={{ marginBottom: hp('2%') }}
      />
      <Button
        title="Create account"
        onPress={() => navigation.navigate('Signup')}
        containerStyle={{ marginBottom: hp('1%') }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp('5%'),
    justifyContent: 'center',
  },
  title: {
    fontSize: wp('6%'),
    fontWeight: '800',
    marginBottom: hp('4%'),
    textAlign: 'center',
  },
  eyeIcon: {
    position: 'absolute',
    right: wp('3%'),
    top: hp('3.5%'),
  },
});

