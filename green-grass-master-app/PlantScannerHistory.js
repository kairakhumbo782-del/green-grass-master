import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PlantScannerReport from './PlantScannerReport';

export default function PlantScannerHistory({ onBack }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadHistory = useCallback(async () => {
    try {
      const savedRecords = await AsyncStorage.getItem(
        '@plant_scanner_history'
      );

      setHistory(savedRecords ? JSON.parse(savedRecords) : []);
    } catch (error) {
      Alert.alert('Error', 'Could not load plant scanner history.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <TouchableOpacity
  onPress={onBack}
  style={styles.backButton}
>
  <Text style={styles.backIcon}>‹</Text>
</TouchableOpacity>

      <Text style={styles.title}>🌿 Plant Scanner History</Text>

      <Text style={styles.subtitle}>
        Your previously identified plants and saved reports.
      </Text>

      {loading ? (
        <ActivityIndicator size="large" color="#8bd34e" />
      ) : history.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🌱</Text>
          <Text style={styles.emptyText}>
            No plant scanner records yet.
          </Text>
          <Text style={styles.subtitle}>
            Your successful plant identifications will appear here.
          </Text>
        </View>
      ) : (
        history.map((record) => (
          <View key={record.id} style={styles.record}>
            <Text style={styles.date}>
              📅 {new Date(record.date).toLocaleString()}
            </Text>

            {record.photo ? (
              <Image
                source={{ uri: record.photo }}
                style={styles.photo}
              />
            ) : null}

            <PlantScannerReport reportMarkdown={record.report} />
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#102b1c',
  },
  content: {
    padding: 18,
    paddingBottom: 40,
  },
  back: {
    color: '#a8e6a1',
    fontSize: 16,
    marginVertical: 15,
  },
  title: {
    color: '#ffffff',
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    color: '#d4ead5',
    fontSize: 14,
    marginBottom: 20,
  },
  empty: {
    backgroundColor: '#1b4930',
    padding: 25,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 15,
  },
  emptyIcon: {
    fontSize: 45,
    marginBottom: 12,
  },
  emptyText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  record: {
    backgroundColor: '#1b4930',
    padding: 16,
    borderRadius: 18,
    marginBottom: 18,
  },
  date: {
    color: '#a8e6a1',
    fontSize: 13,
    marginBottom: 12,
  },
  backButton: {
  width: 42,
  height: 42,
  borderRadius: 21,
  backgroundColor: '#1b4930',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: 15,
},

backIcon: {
  color: '#ffffff',
  fontSize: 34,
  lineHeight: 38,
  fontWeight: 'bold',
},
  photo: {
    width: '100%',
    height: 190,
    borderRadius: 12,
    marginBottom: 12,
  },
});
