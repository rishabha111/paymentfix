import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { getJSON, STORAGE_KEYS } from '../utils/storage';

export default function AcceptedUsersScreen() {
  const [list, setList] = useState<any[]>([]);

  useEffect(() => {
    const load = async () => {
      const v = await getJSON(STORAGE_KEYS.ACCEPTED, []);
      setList(v);
    };
    load();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Accepted</Text>
      <FlatList data={list} keyExtractor={(_,i)=>String(i)} renderItem={({item})=>(
        <View style={styles.row}>
          <Text style={{fontWeight:'700'}}>{item.firstName} {item.lastName}</Text>
          <Text>{item.email}</Text>
        </View>
      )} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:16},
  title:{fontSize:20,fontWeight:'800',marginBottom:12},
  row:{backgroundColor:'#fff',padding:12,borderRadius:8,marginBottom:8}
});
