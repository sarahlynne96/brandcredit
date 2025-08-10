import React, { useContext, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert as RNAlert, ActivityIndicator } from 'react-native';
import { UserContext } from '../App';
import { createUser, createScan } from '../services/api';

export default function ScanScreen({ navigation }) {
  const { user, setUser } = useContext(UserContext);
  const [name, setName] = useState(user ? user.name : '');
  const [email, setEmail] = useState(user ? user.email : '');
  const [usernames, setUsernames] = useState(user ? user.usernames.join(', ') : '');
  const [images, setImages] = useState('');
  const [deepScan, setDeepScan] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!name || !email) {
      RNAlert.alert('Validation', 'Please enter your name and email.');
      return;
    }
    setLoading(true);
    try {
      let createdUser = user;
      if (!user) {
        const userPayload = {
          name,
          email,
          usernames: usernames.split(',').map((u) => u.trim()).filter((u) => u),
          images: images.split(',').map((u) => u.trim()).filter((u) => u),
        };
        createdUser = await createUser(userPayload);
        setUser(createdUser);
      }
      // Always run a scan after ensuring user exists
      await createScan(createdUser.id, deepScan);
      RNAlert.alert('Scan Started', 'Your scan has been queued successfully.');
      navigation.navigate('Home');
    } catch (err) {
      console.error(err);
      RNAlert.alert('Error', 'An error occurred while starting the scan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Set up your profile and run a scan</Text>
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Usernames (comma separated)"
        value={usernames}
        onChangeText={setUsernames}
        autoCapitalize="none"
      />
      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Image URLs (comma separated)"
        value={images}
        onChangeText={setImages}
        autoCapitalize="none"
        multiline
      />
      <View style={styles.buttonContainer}>
        <Button title={loading ? 'Scanning...' : 'Run Scan'} onPress={handleSubmit} disabled={loading} />
      </View>
      {loading && <ActivityIndicator style={{ marginTop: 10 }} />}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    marginBottom: 10,
    borderRadius: 4,
  },
  buttonContainer: {
    marginTop: 10,
  },
});