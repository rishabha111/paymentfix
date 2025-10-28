// // import React, { useState } from 'react';
// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   Alert,
// //   TouchableOpacity,
// //   Dimensions,
// // } from 'react-native';
// // import Input from '../components/Input';
// // import Button from '../components/Button';
// // import { getJSON, saveJSON, STORAGE_KEYS } from '../utils/storage';
// // import Icon from 'react-native-vector-icons/Ionicons';

// // const { width, height } = Dimensions.get('window');

// // const wp = (percentage: string | number) => {
// //   const value =
// //     typeof percentage === 'string' ? parseFloat(percentage) : percentage;
// //   return (width * value) / 100;
// // };

// // const hp = (percentage: string | number) => {
// //   const value =
// //     typeof percentage === 'string' ? parseFloat(percentage) : percentage;
// //   return (height * value) / 100;
// // };

// // export default function SignupScreen({ navigation }: any) {
// //   const [name, setName] = useState('');
// //   const [email, setEmail] = useState('');
// //   const [password, setPassword] = useState('');
// //   const [showPassword, setShowPassword] = useState(false);

// //   const handleSignup = async () => {
// //     console.log('Signup pressed', { name, email, password });
// //     debugger;

// //     if (!name || !email || !password) {
// //       Alert.alert('Validation', 'All fields are required');
// //       return;
// //     }

// //     if (password.length < 8) {
// //       Alert.alert('Validation', 'Password must be at least 8 characters');
// //       return;
// //     }

// //     try {
// //       const users = await getJSON(STORAGE_KEYS.USERS, []);
// //       const exists = users.find((u: any) => u.email === email);
// //       if (exists) {
// //         Alert.alert('Error', 'Email already used');
// //         return;
// //       }

// //       const newUser = { name, email, password };
// //       console.log('Adding user:', newUser);
// //       users.push(newUser);
// //       await saveJSON(STORAGE_KEYS.USERS, users);

// //       Alert.alert('Success', 'Account created. Please login.');
// //       navigation.goBack();
// //     } catch (error) {
// //       console.error('Signup error:', error);
// //       Alert.alert('Error', 'Something went wrong during signup');
// //     }
// //   };

// //   return (
// //     <View style={styles.container}>
// //       <Text style={styles.title}>Create Account</Text>

// //       <Input
// //         label="Name"
// //         value={name}
// //         onChangeText={text => {
// //           setName(text);
// //           console.log('Name:', text);
// //         }}
// //         placeholder="Your name"
// //         containerStyle={{ marginBottom: hp('2%') }}
// //       />

// //       <Input
// //         label="Email"
// //         value={email}
// //         onChangeText={text => {
// //           setEmail(text);
// //           console.log('Email:', text);
// //         }}
// //         placeholder="you@mail.com"
// //         containerStyle={{ marginBottom: hp('2%') }}
// //       />

// //       <View style={{ position: 'relative', marginBottom: hp('2%') }}>
// //         <Input
// //           label="Password"
// //           value={password}
// //           onChangeText={text => {
// //             setPassword(text);
// //             console.log('Password:', text);
// //           }}
// //           placeholder="min 8 chars"
// //           secure={!showPassword}
// //         />
// //         <TouchableOpacity
// //           style={styles.eyeIcon}
// //           onPress={() => setShowPassword(!showPassword)}
// //         >
// //           <Icon
// //             name={showPassword ? 'eye-off' : 'eye'}
// //             size={wp('6%')}
// //             color="#555"
// //           />
// //         </TouchableOpacity>
// //       </View>

// //       <Button
// //         title="Sign up"
// //         onPress={handleSignup}
// //         containerStyle={{ marginBottom: hp('2%') }}
// //       />
// //       <Button title="Back to Login" onPress={() => navigation.goBack()} />
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     paddingHorizontal: wp('5%'),
// //     justifyContent: 'center',
// //   },
// //   title: {
// //     fontSize: wp('6%'),
// //     fontWeight: '800',
// //     marginBottom: hp('4%'),
// //     textAlign: 'center',
// //   },
// //   eyeIcon: {
// //     position: 'absolute',
// //     right: wp('3%'),
// //     top: hp('3.5%'),
// //   },
// // });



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
// import Icon from 'react-native-vector-icons/Ionicons';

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

// export default function SignupScreen({ navigation }: any) {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);

//   const handleSignup = async () => {
//     console.log('Signup pressed', { name, email, password });
//     debugger;

//     if (!name || !email || !password) {
//       Alert.alert('Validation', 'All fields are required');
//       return;
//     }

//     if (password.length < 8) {
//       Alert.alert('Validation', 'Password must be at least 8 characters');
//       return;
//     }

//     try {
//       const users = await getJSON(STORAGE_KEYS.USERS, []);
//       const exists = users.find((u: any) => u.email === email);
//       if (exists) {
//         Alert.alert('Error', 'Email already used');
//         return;
//       }

//       const newUser = { name, email, password };
//       console.log('Adding user:', newUser);
//       users.push(newUser);
//       await saveJSON(STORAGE_KEYS.USERS, users);

//       Alert.alert('Success', 'Account created. Please login.');
//       navigation.goBack();
//     } catch (error) {
//       console.error('Signup error:', error);
//       Alert.alert('Error', 'Something went wrong during signup');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Create Account</Text>

//       {/* Name */}
//       <Input
//         label="Name"
//         value={name}
//         onChangeText={setName}
//         placeholder="Your name"
//         containerStyle={{ marginBottom: hp('2%') }}
//         textAlign="left"
//       />

//       {/* Email */}
//       <Input
//         label="Email"
//         value={email}
//         onChangeText={setEmail}
//         placeholder="you@mail.com"
//         keyboardType="email-address"   // ✅ better keyboard
//         containerStyle={{ marginBottom: hp('2%') }}
//         textAlign="left"
//       />

//       {/* Password */}
//       <View style={{ position: 'relative', marginBottom: hp('2%') }}>
//         <Input
//           label="Password"
//           value={password}
//           onChangeText={setPassword}
//           placeholder="min 8 chars"
//           secure={!showPassword}
//           textAlign="left"   // ✅ ensures dots/text align left
//         />
//         <TouchableOpacity
//           style={styles.eyeIcon}
//           onPress={() => setShowPassword(!showPassword)}
//         >
//           <Icon
//             name={showPassword ? 'eye-off' : 'eye'}
//             size={wp('6%')}
//             color="#555"
//           />
//         </TouchableOpacity>
//       </View>

//       {/* Buttons */}
//       <Button
//         title="Sign up"
//         onPress={handleSignup}
//         containerStyle={{ marginBottom: hp('2%') }}
//       />
//       <Button title="Back to Login" onPress={() => navigation.goBack()} />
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
import FontAwesome from 'react-native-vector-icons/FontAwesome'; // ✅ import FontAwesome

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

export default function SignupScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !password) {
      Alert.alert('Validation', 'All fields are required');
      return;
    }

    if (password.length < 8) {
      Alert.alert('Validation', 'Password must be at least 8 characters');
      return;
    }

    try {
      const users = await getJSON(STORAGE_KEYS.USERS, []);
      const exists = users.find((u: any) => u.email === email);
      if (exists) {
        Alert.alert('Error', 'Email already used');
        return;
      }

      const newUser = { name, email, password };
      users.push(newUser);
      await saveJSON(STORAGE_KEYS.USERS, users);

      Alert.alert('Success', 'Account created. Please login.');
      navigation.goBack();
    } catch (error) {
      console.error('Signup error:', error);
      Alert.alert('Error', 'Something went wrong during signup');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <Input
        label="Name"
        value={name}
        onChangeText={setName}
        placeholder="Your name"
        containerStyle={{ marginBottom: hp('2%') }}
      />

      <Input
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="you@mail.com"
        containerStyle={{ marginBottom: hp('2%') }}
      />

      {/* Password field with eye toggle */}
      <View style={{ position: 'relative', marginBottom: hp('2%') }}>
        <Input
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="min 8 chars"
          secure={!showPassword}
        />
        <TouchableOpacity
          style={styles.eyeIcon}
          onPress={() => setShowPassword(!showPassword)}
        >
          <FontAwesome
            name={showPassword ? 'eye-slash' : 'eye'} // ✅ eye toggle
            size={wp('6%')}
            color="#555"
          />
        </TouchableOpacity>
      </View>

      <Button
        title="Sign up"
        onPress={handleSignup}
        containerStyle={{ marginBottom: hp('2%') }}
      />
      <Button title="Back to Login" onPress={() => navigation.goBack()} />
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
