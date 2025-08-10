import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { UserContext } from '../App';

export default function ProfileScreen() {
  const { user } = useContext(UserContext);
  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.notice}>No user profile set up.</Text>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Your Profile</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.value}>{user.name}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{user.email}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Usernames:</Text>
        <Text style={styles.value}>{user.usernames.join(', ') || 'None'}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Images:</Text>
        <Text style={styles.value}>{user.images.join(', ') || 'None'}</Text>
      </View>
      <Text style={styles.note}>Editing your profile is not implemented in this MVP.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  label: {
    fontWeight: 'bold',
    marginRight: 6,
  },
  value: {
    flexShrink: 1,
  },
  notice: {
    fontSize: 16,
    color: '#666',
  },
  note: {
    marginTop: 20,
    fontSize: 12,
    color: '#999',
  },
});