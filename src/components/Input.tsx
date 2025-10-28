import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

type Props = {
  label?: string;
  value: string;
  onChangeText: (t: string) => void;
  secure?: boolean;
  placeholder?: string;
};

export default function Input({ label, value, onChangeText, secure, placeholder }: Props) {
  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secure}
        placeholder={placeholder}
        style={styles.input}
        autoCapitalize="none"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 12 },
  label: { marginBottom: 6, fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: '#fff'
  }
});




// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   StyleSheet,
//   TouchableOpacity,
// } from 'react-native';
// import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
// import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

// type Props = {
//   label?: string;
//   value: string;
//   onChangeText: (t: string) => void;
//   secure?: boolean; // if true, show eye toggle
//   placeholder?: string;
// };

// export default function Input({
//   label,
//   value,
//   onChangeText,
//   secure,
//   placeholder,
// }: Props) {
//   const [showPassword, setShowPassword] = useState(false);

//   const isPassword = !!secure;

//   return (
//     <View style={styles.container}>
//       {label ? <Text style={styles.label}>{label}</Text> : null}

//       <View style={styles.inputWrapper}>
//         <TextInput
//           value={value}
//           onChangeText={onChangeText}
//           secureTextEntry={isPassword && !showPassword}
//           placeholder={placeholder}
//           placeholderTextColor="#999"
//           style={styles.input}
//           autoCapitalize="none"
//           autoCorrect={false}
//           underlineColorAndroid="transparent"
//           textContentType="none"
//           autoComplete="off"
//           passwordRules=""
//         />

//         {isPassword && (
//           <TouchableOpacity
//             style={styles.eyeIcon}
//             onPress={() => setShowPassword(!showPassword)}
//           >
//             <FontAwesomeIcon
//               icon={showPassword ? faEyeSlash : faEye}
//               size={18}
//               color="#555"
//             />
//           </TouchableOpacity>
//         )}
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { marginBottom: 12 },
//   label: { marginBottom: 6, fontWeight: '600', color: '#222' },
//   inputWrapper: {
//     position: 'relative',
//     justifyContent: 'center',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 8,
//     padding: 10,
//     fontSize: 16,
//     backgroundColor: '#fff',
//     color: '#000',
//     paddingRight: 40, // space for eye icon
//   },
//   eyeIcon: {
//     position: 'absolute',
//     right: 10,
//   },
// });
