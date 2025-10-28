import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ServiceCard({ title, price, onBook }) {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.price}>{price}</Text>
      </View>
      <TouchableOpacity style={styles.button} onPress={onBook}>
        <Text style={styles.buttonText}>Book</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor:'#fff', borderRadius:16, padding:20, shadowColor:'#000', shadowOpacity:0.1, shadowRadius:6, elevation:4, flexDirection:'row', justifyContent:'space-between', alignItems:'center' },
  title: { fontSize:18, fontWeight:'600', color:'#222' },
  price: { fontSize:16, color:'#666', marginTop:4 },
  button: { backgroundColor:'#007aff', paddingVertical:8, paddingHorizontal:16, borderRadius:10 },
  buttonText: { color:'#fff', fontWeight:'600' },
});
