import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button, FlatList, ActivityIndicator } from 'react-native';
import { UserContext } from '../App';
import { getUserScans } from '../services/api';

export default function HomeScreen({ navigation }) {
  const { user } = useContext(UserContext);
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchScans() {
      if (!user) return;
      setLoading(true);
      try {
        const data = await getUserScans(user.id);
        setScans(data);
        setError(null);
      } catch (e) {
        console.error(e);
        setError('Failed to load scans');
      } finally {
        setLoading(false);
      }
    }
    fetchScans();
  }, [user]);

  const renderScanItem = ({ item }) => (
    <View style={styles.scanItem}>
      <Text style={styles.scanTitle}>Scan #{item.scan_id}</Text>
      <Text style={styles.scanDate}>{item.created_at}</Text>
      <Text style={styles.scanMatches}>{item.matches.length} matches found</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {!user && (
        <View>
          <Text style={styles.notice}>You haven't set up a profile yet.</Text>
          <Button title="Create Profile & Scan" onPress={() => navigation.navigate('Scan')} />
        </View>
      )}
      {user && (
        <View style={{ flex: 1 }}>
          <Text style={styles.welcome}>Welcome, {user.name}</Text>
          <Button title="Run New Scan" onPress={() => navigation.navigate('Scan')} />
          <Button title="View Alerts" onPress={() => navigation.navigate('Alerts')} />
          <Button title="Profile" onPress={() => navigation.navigate('Profile')} />
          {loading && <ActivityIndicator style={{ marginTop: 20 }} />}
          {error && <Text style={styles.error}>{error}</Text>}
          {!loading && scans.length === 0 && <Text style={styles.notice}>No scans yet.</Text>}
          <FlatList
            data={scans}
            renderItem={renderScanItem}
            keyExtractor={(item) => item.scan_id.toString()}
            contentContainerStyle={{ paddingVertical: 10 }}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  welcome: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  notice: {
    fontSize: 16,
    marginVertical: 10,
    color: '#666',
  },
  error: {
    color: 'red',
    marginTop: 10,
  },
  scanItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  scanTitle: {
    fontWeight: 'bold',
  },
  scanDate: {
    fontSize: 12,
    color: '#888',
  },
  scanMatches: {
    fontSize: 14,
    marginTop: 4,
  },
});