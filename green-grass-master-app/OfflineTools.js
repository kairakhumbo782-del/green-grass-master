
import React, { useState } from 'react';
import PesticideGuide from './PesticideGuide';
import PlantingCalendar from './PlantingCalendar';
import WateringGuide from './WateringGuide';
import FarmingCalculator from './FarmingCalculator';
import OfflinePlantLibrary from './OfflinePlantLibrary';
import OfflineDiseaseGuide from './OfflineDiseaseGuide';
import DiagnosisHistory from './DiagnosisHistory';
import PlantScannerHistory from './PlantScannerHistory';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

export default function OfflineTools({ onBack }) {
  const [selectedTool, setSelectedTool] = useState(null);
  const [showPesticideGuide, setShowPesticideGuide] = useState(false);
  const [showPlantingCalendar, setShowPlantingCalendar] = useState(false);
  const [showWateringGuide, setShowWateringGuide] = useState(false);
  const [showFarmingCalculator, setShowFarmingCalculator] = useState(false);
  const [showOfflinePlantLibrary, setShowOfflinePlantLibrary] = useState(false);
  const [showOfflineDiseaseGuide, setShowOfflineDiseaseGuide] = useState(false);
  const [showDiagnosisHistory, setShowDiagnosisHistory] = useState(false);
  const [showPlantScannerHistory, setShowPlantScannerHistory] = useState(false);

if (showPesticideGuide) {
  return (
    <PesticideGuide
      onBack={() => setShowPesticideGuide(false)}
    />
  );
}
  if (showPlantingCalendar) {
  return (
    <PlantingCalendar
      onBack={() => setShowPlantingCalendar(false)}
    />
  );
  }
  if (showWateringGuide) {
  return (
    <WateringGuide
      onBack={() => setShowWateringGuide(false)}
    />
  );
  }
  if (showFarmingCalculator) {
  return (
    <FarmingCalculator
      onBack={() => setShowFarmingCalculator(false)}
    />
  );
  }
  if (showOfflinePlantLibrary) {
  return (
    <OfflinePlantLibrary
      onBack={() => setShowOfflinePlantLibrary(false)}
    />
  );
  }
   if (showOfflineDiseaseGuide) {
  return (
    <OfflineDiseaseGuide
      onBack={() => setShowOfflineDiseaseGuide(false)}
    />
  );
}
  if (showDiagnosisHistory) {
  return (
    <DiagnosisHistory
      onBack={() => setShowDiagnosisHistory(false)}
    />
  );
}

if (showPlantScannerHistory) {
  return (
    <PlantScannerHistory
      onBack={() => setShowPlantScannerHistory(false)}
    />
  );
}

  const tools = [
    {
      title: '🌱 Offline Plant Library',
      description: 'Explore plant names, characteristics and growing information.',
      action: 'offline-plant-library',
    },
    {
      title: '🦠 Plant Diseases and Treatments',
      description: 'Learn about common plant diseases, symptoms and management.',
      action: 'offline-disease-guide',
    },
    {
      title: '📅 Malawi Planting Calendar',
      description: 'Explore seasonal planting guidance for Malawi.',
      action: 'planting-calendar',
    },
    {
      title: '💧 Watering and Plant Care',
      description: 'Learn about watering, pruning and general plant care.',
      action: 'watering-guide',
    },
    {
      title: '🧮 Farming Calculator',
      description: 'Calculate plant spacing, seed requirements and other farming measurements.',
      action: 'farming-calculator',
    },
    {
  title: '📋 Plant Diagnosis History',
  description: 'View your previously saved plant health diagnoses and reports.',
  action: 'diagnosis-history',
},
{
  title: '🌿 Plant Scanner History',
  description: 'View previously identified plants, photographs and saved reports.',
  action: 'scanner-history',
},
    {
      title: '🧴 Common Pesticides and Their Uses',
      description: 'Explore insecticides, fungicides, herbicides, acaricides and nematicides, including product photographs.',
      action: 'pesticides',
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          onPress={onBack}
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.title}>OFFLINE TOOLS</Text>

        <Text style={styles.subtitle}>
          Useful farming and plant care information available
          without an internet connection.
        </Text>

        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>OFFLINE ACCESS</Text>
          <Text style={styles.noticeText}>
            These guides will be stored on your device.
            AI plant diagnosis and live weather still require
            an internet connection.
          </Text>
        </View>

        {tools.map((tool, index) => (
          <TouchableOpacity
            key={index}
            style={styles.toolCard}
            onPress={() => {
  if (tool.action === 'pesticides') {
    setShowPesticideGuide(true);

  } else if (tool.action === 'planting-calendar') {
    setShowPlantingCalendar(true);

  } else if (tool.action === 'watering-guide') {
    setShowWateringGuide(true);

  } else if (tool.action === 'farming-calculator') {
    setShowFarmingCalculator(true);

  } else if (tool.action === 'offline-plant-library') {
  setShowOfflinePlantLibrary(true);

  } else if (tool.action === 'offline-disease-guide') {
  setShowOfflineDiseaseGuide(true);
    
 } else if (tool.action === 'diagnosis-history') {
  setShowDiagnosisHistory(true);

 } else if (tool.action === 'scanner-history') {
  setShowPlantScannerHistory(true);

  } else {
    setSelectedTool(tool.title);
  }
}}
          >
            <Text style={styles.toolTitle}>{tool.title}</Text>
            <Text style={styles.toolDescription}>
              {tool.description}
            </Text>
            <Text style={styles.openText}>OPEN GUIDE →</Text>
          </TouchableOpacity>
        ))}

        {selectedTool && (
          <View style={styles.notice}>
            <Text style={styles.noticeTitle}>
              {selectedTool}
            </Text>
            <Text style={styles.noticeText}>
              This guide will be added in the next development
              step. Its information will be available offline.
            </Text>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setSelectedTool(null)}
            >
              <Text style={styles.closeButtonText}>CLOSE</Text>
            </TouchableOpacity>
          </View>
        )}

        <Text style={styles.footer}>
          Plant Master - Helping you grow better.
        </Text>
      </ScrollView>

      <Text style={styles.watermark}>@sagacious</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#102d1b',
  },

  content: {
    padding: 18,
    paddingBottom: 45,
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

  title: {
    color: '#ffffff',
    fontSize: 25,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 2,
    marginBottom: 10,
  },

  subtitle: {
    color: '#d5e8d8',
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 20,
  },

  notice: {
    backgroundColor: 'rgba(76, 175, 80, 0.25)',
    borderRadius: 15,
    padding: 17,
    marginBottom: 16,
  },

  noticeTitle: {
    color: '#c8f59b',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  noticeText: {
    color: '#ffffff',
    fontSize: 14,
    lineHeight: 21,
  },

  toolCard: {
    backgroundColor: 'rgba(23, 76, 45, 0.95)',
    padding: 17,
    borderRadius: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(200, 245, 155, 0.35)',
  },

  toolTitle: {
    color: '#c8f59b',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 7,
  },

  toolDescription: {
    color: '#ffffff',
    fontSize: 13,
    lineHeight: 19,
  },

  openText: {
    color: '#9bdc62',
    fontWeight: 'bold',
    fontSize: 12,
    marginTop: 12,
  },

  closeButton: {
    backgroundColor: '#9bdc62',
    padding: 11,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 14,
  },

  closeButtonText: {
    color: '#12331e',
    fontWeight: 'bold',
  },

  footer: {
    color: '#ffffff',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 12,
  },

  watermark: {
    position: 'absolute',
    bottom: 8,
    alignSelf: 'center',
    color: '#ffffff',
    opacity: 0.45,
    fontSize: 12,
    letterSpacing: 1,
  },
});

