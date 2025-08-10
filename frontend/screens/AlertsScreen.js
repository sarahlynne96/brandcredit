import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { UserContext } from '../App';
import { getUserAlerts } from '../services/api';

export default function AlertsScreen() {
  const { user } = useContext(UserContext);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAlerts() {
      if (!user) return;
      setLoading(true);
      try {
        const data = await getUserAlerts(user.id);
        setAlerts(data);
        setError(null);
      } catch (e) {
        console.error(e);
        setError('Failed to load alerts');
      } finally {
        setLoading(false);
      }
    }
    fetchAlerts();
  }, [user]);

  const renderAlertItem = ({ item }) => (
    <View style={styles.alertItem}>
      <Text style={styles.alertTitle}>{item.match.title}</Text>
      <Text style={styles.alertUrl}>{item.match.url}</Text>
      <Text style={styles.alertSnippet}>{item.match.snippet}</Text>
      <Text style={styles.alertConf}>Confidence: {(item.match.confidence * 100).toFixed(0)}%</Text>
      <Text style={styles.alertDate}>{item.created_at}</Text>
    </View>
  );

  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.notice}>No user profile set up.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Alerts for {user.name}</Text>
      {loading && <ActivityIndicator />}
      {error && <Text style={styles.error}>{error}</Text>}
      {!loading && alerts.length === 0 && <Text style={styles.notice}>No alerts yet.</Text>}
      <FlatList
        data={alerts}
        renderItem={renderAlertItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingVertical: 10 }}
      />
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
  notice: {
    fontSize: 16,
    color: '#666',
  },
  error: {
    color: 'red',
    marginBottom: 10,
  },
  alertItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  alertTitle: {
    fontWeight: 'bold',
  },
  alertUrl: {
    color: '#0066cc',
    textDecorationLine: 'underline',
  },
  alertSnippet: {
    marginTop: 4,
  },
  alertConf: {
    marginTop: 2,
    fontStyle: 'italic',
  },
  alertDate: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
});