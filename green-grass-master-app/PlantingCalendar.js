
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

const crops = [
  {
    name: '🌽 Maize',
    season: 'November–December',
    harvest: 'April–June',
    details: 'Prepare land before the rains. Plant after effective, sustained rains have wetted the soil. Planting weeks vary by district and variety.',
    activities: [
      'August–October: Prepare land and obtain suitable seed.',
      'November–December: Plant after effective rains.',
      'December–February: Weed and monitor crop growth.',
      'March–April: Monitor maturity and prepare for harvest.',
      'April–June: Harvest according to variety and maturity.',
    ],
  },
  {
    name: '🥜 Groundnuts',
    season: 'Late November–December',
    harvest: 'April–June',
    details: 'Plant when predictable, sustained rains begin. Avoid late planting; the Malawi groundnut production guide advises against planting after 15 January because of drought and rosette disease risks.',
    activities: [
      'Before rains: Prepare ridges and obtain quality seed.',
      'Late November–December: Plant with effective rains.',
      'December–February: Weed and monitor for pests.',
      'March–April: Monitor pod development.',
      'April–June: Harvest when mature.',
    ],
  },
  {
    name: '🌱 Soybeans',
    season: 'December–January',
    harvest: 'April–June',
    details: 'For rain-fed production, wait until effective rains are established. A Malawi production guide recommends around 30 mm cumulative effective rainfall. Winter production is also possible with irrigation or residual moisture.',
    activities: [
      'Before planting: Select suitable varieties and prepare land.',
      'December–January: Plant after effective rains are established.',
      'At planting: Use the appropriate soybean inoculant where recommended.',
      'January–March: Weed and monitor crop development.',
      'April–June: Harvest when mature.',
      'May–June: Possible winter planting with suitable moisture.',
    ],
  },
  {
    name: '🫘 Common Beans',
    season: 'December–January',
    harvest: 'February–April',
    details: 'Common beans are often grown during the rainy season, including as an intercrop. Timing depends on rainfall, variety and local conditions.',
    activities: [
      'November–December: Prepare land and obtain seed.',
      'December–January: Plant when soil moisture is suitable.',
      'January–February: Weed and monitor diseases.',
      'February–April: Harvest according to variety.',
    ],
  },
  {
    name: '🌾 Rice',
    season: 'December–January',
    harvest: 'April–July',
    details: 'Planting depends on water availability, production system and variety. Irrigated rice may follow a different calendar from rain-fed rice.',
    activities: [
      'Before planting: Prepare the field and water supply.',
      'December–January: Typical rain-fed planting period in some areas.',
      'January–March: Manage weeds and water.',
      'April–July: Harvest depending on variety and planting date.',
    ],
  },
  {
    name: '🌿 Cassava',
    season: 'With established rains',
    harvest: 'Approximately 8–18 months, depending on variety and use.',
    details: 'Cassava is a long-duration crop. Plant healthy cuttings when soil moisture is adequate. Planting and harvesting can vary by location.',
    activities: [
      'Before planting: Select healthy, disease-free stems.',
      'Rainy season: Plant when soil moisture is suitable.',
      'Growing period: Weed and monitor for pests and diseases.',
      'Harvest: According to variety and intended use.',
    ],
  },
  {
    name: '🌿 Pigeon Peas',
    season: 'November–December',
    harvest: 'May–August',
    details: 'A rain-fed crop grown in several parts of Malawi. Planting should follow effective rains and suit the local variety and growing season.',
    activities: [
      'Before rains: Prepare land and select seed.',
      'November–December: Plant after effective rains.',
      'January–March: Weed and monitor growth.',
      'May–August: Harvest according to maturity.',
    ],
  },
];

export default function PlantingCalendar({ onBack }) {
  const [selectedCrop, setSelectedCrop] = useState(null);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
        >
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.heading}>MALAWI PLANTING CALENDAR</Text>

        <Text style={styles.subtitle}>
          Seasonal planting and farming guidance for Malawi.
        </Text>

        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>IMPORTANT PLANTING ADVICE</Text>
          <Text style={styles.noticeText}>
            Plant after effective, sustained rains rather than relying
            on the first isolated shower. Planting periods vary by
            district, altitude, rainfall and crop variety.
          </Text>
        </View>

        {selectedCrop ? (
          <View style={styles.detailCard}>
            <Text style={styles.cropTitle}>{selectedCrop.name}</Text>

            <Text style={styles.label}>Typical planting period</Text>
            <Text style={styles.value}>{selectedCrop.season}</Text>

            <Text style={styles.label}>Typical harvest period</Text>
            <Text style={styles.value}>{selectedCrop.harvest}</Text>

            <Text style={styles.label}>Growing guidance</Text>
            <Text style={styles.value}>{selectedCrop.details}</Text>

            <Text style={styles.label}>Seasonal activities</Text>

            {selectedCrop.activities.map((activity, index) => (
              <Text style={styles.activity} key={index}>
                • {activity}
              </Text>
            ))}

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setSelectedCrop(null)}
            >
              <Text style={styles.closeText}>BACK TO CROPS</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <Text style={styles.sectionTitle}>SELECT A CROP</Text>

            {crops.map((crop) => (
              <TouchableOpacity
                key={crop.name}
                style={styles.cropCard}
                onPress={() => setSelectedCrop(crop)}
              >
                <Text style={styles.cropName}>{crop.name}</Text>
                <Text style={styles.cropInfo}>
                  Planting: {crop.season}
                </Text>
                <Text style={styles.cropInfo}>
                  Harvest: {crop.harvest}
                </Text>
                <Text style={styles.openText}>VIEW CALENDAR →</Text>
              </TouchableOpacity>
            ))}
          </>
        )}

        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>WINTER FARMING</Text>
          <Text style={styles.noticeText}>
            Some crops can be grown outside the rainy season using
            irrigation or residual soil moisture. Check local water
            availability and crop recommendations before planting.
          </Text>
        </View>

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
  heading: {
    color: '#ffffff',
    fontSize: 23,
    fontWeight: '900',
    textAlign: 'center',
  },
  subtitle: {
    color: '#d5e8d8',
    textAlign: 'center',
    marginVertical: 12,
    lineHeight: 21,
  },
  notice: {
    backgroundColor: 'rgba(76, 175, 80, 0.25)',
    borderRadius: 15,
    padding: 16,
    marginBottom: 16,
  },
  noticeTitle: {
    color: '#c8f59b',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  noticeText: {
    color: '#ffffff',
    fontSize: 13,
    lineHeight: 21,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 12,
  },
  cropCard: {
    backgroundColor: 'rgba(23, 76, 45, 0.95)',
    padding: 17,
    borderRadius: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(200, 245, 155, 0.35)',
  },
  cropName: {
    color: '#c8f59b',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  cropInfo: {
    color: '#ffffff',
    fontSize: 13,
    marginBottom: 5,
  },
  openText: {
    color: '#9bdc62',
    fontWeight: 'bold',
    fontSize: 12,
    marginTop: 10,
  },
  detailCard: {
    backgroundColor: '#174c2d',
    padding: 18,
    borderRadius: 15,
  },
  cropTitle: {
    color: '#c8f59b',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  label: {
    color: '#9bdc62',
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 6,
  },
  value: {
    color: '#ffffff',
    fontSize: 14,
    lineHeight: 22,
  },
  activity: {
    color: '#ffffff',
    fontSize: 13,
    lineHeight: 22,
    marginBottom: 5,
  },
  closeButton: {
    backgroundColor: '#9bdc62',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  closeText: {
    color: '#12331e',
    fontWeight: 'bold',
  },
  footer: {
    color: '#ffffff',
    textAlign: 'center',
    marginTop: 20,
    opacity: 0.6,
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

