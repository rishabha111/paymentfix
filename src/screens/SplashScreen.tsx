import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { getJSON, STORAGE_KEYS } from '../utils/storage';

export default function SplashScreen({ navigation }: any) {
  useEffect(() => {
    const t = setTimeout(async () => {
      const session = await getJSON(STORAGE_KEYS.SESSION, null);
      if (session && session.email) {
        navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
      } else {
        navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
      }
    }, 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Swipe App</Text>
      <ActivityIndicator size="large" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#f2f2f2' },
  title: { fontSize:28, fontWeight:'800', marginBottom:12 }
});
