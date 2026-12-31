

import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

const wateringSections = [
  {
    title: '1. Best Time to Water',
    icon: '🌅',
    items: [
      'Early morning is generally the best time to water plants.',
      'Watering in the morning allows plants to absorb moisture before the heat of the day.',
      'Evening watering can be useful when necessary, but avoid leaving foliage wet overnight.',
      'Avoid unnecessary watering during the hottest part of the day.',
    ],
  },
  {
    title: '2. Watering Common Crops',
    icon: '🌱',
    items: [
      'Maize: Maintain adequate soil moisture during germination, flowering and grain formation.',
      'Groundnuts: Keep the soil moist during establishment and flowering, and avoid waterlogging.',
      'Beans: Water consistently during flowering and pod formation.',
      'Soybeans: Maintain moisture during flowering and pod development.',
      'Tomatoes: Water regularly and consistently, especially during flowering and fruit development.',
      'Leafy vegetables: Water frequently enough to prevent the soil from drying out completely.',
      'Cassava: Young plants need moisture while establishing. Established plants are more drought tolerant.',
    ],
  },
  {
    title: '3. Signs of Underwatering',
    icon: '🥀',
    items: [
      'Leaves become wilted or droop.',
      'Leaf edges become dry or brown.',
      'Soil becomes very dry and hard.',
      'Plants may grow slowly.',
      'Flowers or young fruits may drop.',
      'Check the soil before watering because wilting can also have other causes.',
    ],
  },
  {
    title: '4. Signs of Overwatering',
    icon: '💧',
    items: [
      'Soil remains wet for long periods.',
      'Leaves turn yellow even when the plant has enough water.',
      'Roots may become soft or rotten.',
      'Fungal diseases may become more common.',
      'Water may collect around plant roots.',
      'Improve drainage and allow the soil to dry appropriately before watering again.',
    ],
  },
  {
    title: '5. Water Conservation',
    icon: '♻️',
    items: [
      'Apply mulch around plants to reduce evaporation.',
      'Use watering cans or drip irrigation to direct water towards plant roots.',
      'Collect rainwater safely for garden use.',
      'Water the root zone rather than unnecessarily wetting the whole field.',
      'Remove weeds that compete with crops for water.',
      'Improve soil organic matter using suitable compost or well-decomposed manure.',
    ],
  },
  {
    title: '6. Mulching and Soil Moisture',
    icon: '🌾',
    items: [
      'Use dry grass, crop residues or other suitable organic materials as mulch.',
      'Keep mulch slightly away from plant stems to reduce rotting.',
      'Mulch helps conserve soil moisture and suppress weeds.',
      'Avoid using diseased plant materials as mulch.',
      'Check soil moisture beneath the mulch before watering.',
    ],
  },
  {
    title: '7. Malawi Rainy and Dry Seasons',
    icon: '🌧️',
    items: [
      'Rainy season: Monitor rainfall and avoid unnecessary irrigation.',
      'Check fields for waterlogging and maintain drainage where needed.',
      'Dry season: Water crops according to soil moisture, crop stage and available water.',
      'Prioritise young plants and crops at flowering or fruit development stages.',
      'Use mulch and water-efficient irrigation where possible.',
      'Local rainfall and soil conditions differ across Malawi, so adjust watering to your area.',
    ],
  },
];

export default function WateringGuide({ onBack }) {
  const [expandedSection, setExpandedSection] = useState(null);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
        >
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <View style={styles.headerText}>
          <Text style={styles.title}>Watering & Plant Care</Text>
          <Text style={styles.subtitle}>
            Practical water management guide
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.introCard}>
          <Text style={styles.introTitle}>Healthy plants need the right amount of water</Text>
          <Text style={styles.introText}>
            Learn how to water crops and garden plants, recognise moisture
            problems and conserve water throughout Malawi's farming seasons.
          </Text>
        </View>

        {wateringSections.map((section, index) => {
          const expanded = expandedSection === index;

          return (
            <View key={section.title} style={styles.sectionCard}>
              <TouchableOpacity
                style={styles.sectionHeader}
                onPress={() =>
                  setExpandedSection(expanded ? null : index)
                }
                activeOpacity={0.8}
              >
                <Text style={styles.sectionIcon}>{section.icon}</Text>

                <Text style={styles.sectionTitle}>
                  {section.title}
                </Text>

                <Text style={styles.expandIcon}>
                  {expanded ? '−' : '+'}
                </Text>
              </TouchableOpacity>

              {expanded && (
                <View style={styles.sectionBody}>
                  {section.items.map((item, itemIndex) => (
                    <View key={itemIndex} style={styles.tipRow}>
                      <Text style={styles.bullet}>•</Text>
                      <Text style={styles.tipText}>{item}</Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          );
        })}

        <View style={styles.noteCard}>
          <Text style={styles.noteTitle}>Important farming tip</Text>
          <Text style={styles.noteText}>
            Do not follow a fixed watering schedule without checking the soil.
            Water needs depend on crop type, growth stage, soil, weather and
            drainage. Avoid both drought stress and waterlogging.
          </Text>
        </View>

        <Text style={styles.footer}>
          Plant Master • @sagacious
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f7f1',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#dce8dc',
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#1b4930',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  backText: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: 'bold',
    lineHeight: 38,
  },
  headerText: {
    flex: 1,
  },
  title: {
    color: '#1b4930',
    fontSize: 20,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#718071',
    fontSize: 12,
    marginTop: 3,
  },
  content: {
    padding: 15,
    paddingBottom: 30,
  },
  introCard: {
    backgroundColor: '#1b4930',
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
  },
  introTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  introText: {
    color: '#e2eee3',
    fontSize: 14,
    lineHeight: 21,
  },
  sectionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e9df',
    overflow: 'hidden',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  sectionIcon: {
    fontSize: 22,
    marginRight: 12,
  },
  sectionTitle: {
    flex: 1,
    color: '#214b32',
    fontSize: 15,
    fontWeight: 'bold',
  },
  expandIcon: {
    color: '#1b4930',
    fontSize: 24,
    fontWeight: 'bold',
  },
  sectionBody: {
    paddingHorizontal: 15,
    paddingBottom: 15,
    borderTopWidth: 1,
    borderTopColor: '#edf1ec',
  },
  tipRow: {
    flexDirection: 'row',
    marginTop: 11,
  },
  bullet: {
    color: '#34804b',
    fontSize: 18,
    marginRight: 9,
  },
  tipText: {
    flex: 1,
    color: '#455449',
    fontSize: 13,
    lineHeight: 20,
  },
  noteCard: {
    backgroundColor: '#e5f0e4',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
  },
  noteTitle: {
    color: '#1b4930',
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 7,
  },
  noteText: {
    color: '#455449',
    fontSize: 13,
    lineHeight: 20,
  },
  footer: {
    textAlign: 'center',
    color: '#8a9a8a',
    fontSize: 11,
    marginTop: 22,
  },
});
