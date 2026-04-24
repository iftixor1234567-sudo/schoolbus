// Maktab Avtobus App (Expo MVP)
import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busLocation, setBusLocation] = useState({ lat: 41.2995, lng: 69.2401 });

  useEffect(() => {
    if (!loggedIn) return;
    const interval = setInterval(() => {
      setBusLocation(prev => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.001,
        lng: prev.lng + (Math.random() - 0.5) * 0.001,
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, [loggedIn]);

  if (!loggedIn) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Maktab Avtobus App</Text>
        <TextInput placeholder="Username" value={username} onChangeText={setUsername} style={styles.input}/>
        <TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} style={styles.input}/>
        <Button title="Kirish" onPress={() => setLoggedIn(true)} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚍 Avtobus Tracking</Text>
      <Text>Lat: {busLocation.lat.toFixed(5)}</Text>
      <Text>Lng: {busLocation.lng.toFixed(5)}</Text>
      <Button title="Chiqish" onPress={() => setLoggedIn(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,justifyContent:"center",padding:20},
  title:{fontSize:22,fontWeight:"bold",marginBottom:20},
  input:{borderWidth:1,padding:8,marginBottom:10,borderRadius:5}
});
