
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

const plants = [
  {
    id: 'maize',
    name: 'Maize',
    scientific: 'Zea mays',
    icon: '🌽',
    category: 'Cereal',
    description: 'An important staple food crop widely grown in Malawi.',
    sections: [
      {
        title: 'Growing Conditions',
        details: 'Maize grows best in warm conditions, fertile well-drained soil and adequate moisture. Avoid waterlogged fields.',
      },
      {
        title: 'Planting',
        details: 'Plant when effective rains are established. Use certified seed and follow the recommended spacing and seed rate for your variety.',
      },
      {
        title: 'Crop Care',
        details: 'Control weeds early, maintain soil fertility and monitor for fall armyworm, stalk borers and leaf diseases.',
      },
      {
        title: 'Harvesting',
        details: 'Harvest when cobs and husks are dry and grains have matured. Dry grain properly before storage.',
      },
      {
        title: 'Common Problems',
        details: 'Fall armyworm, stalk borers, maize streak disease, grey leaf spot and poor soil fertility.',
      },
    ],
  },
  {
    id: 'groundnuts',
    name: 'Groundnuts',
    scientific: 'Arachis hypogaea',
    icon: '🥜',
    category: 'Legume',
    description: 'A valuable food and cash crop that also contributes to soil fertility.',
    sections: [
      {
        title: 'Growing Conditions',
        details: 'Prefer warm weather, loose well-drained sandy loam soil and adequate moisture.',
      },
      {
        title: 'Planting',
        details: 'Plant with established rains. Use good-quality seed and locally recommended varieties and spacing.',
      },
      {
        title: 'Crop Care',
        details: 'Control weeds, avoid excessive soil disturbance around flowering and pegging, and maintain good drainage.',
      },
      {
        title: 'Harvesting',
        details: 'Harvest when most pods are mature. Dry properly to reduce mould and aflatoxin contamination.',
      },
      {
        title: 'Common Problems',
        details: 'Groundnut rosette disease, leaf spots, termites and aflatoxin contamination caused by moulds.',
      },
    ],
  },
  {
    id: 'soybeans',
    name: 'Soybeans',
    scientific: 'Glycine max',
    icon: '🫘',
    category: 'Legume',
    description: 'A protein-rich crop used for food, animal feed and processing.',
    sections: [
      {
        title: 'Growing Conditions',
        details: 'Require warm conditions, well-drained soil and adequate moisture, especially during flowering and pod formation.',
      },
      {
        title: 'Planting',
        details: 'Plant after effective rains are established. Use recommended varieties, spacing and suitable inoculant where advised.',
      },
      {
        title: 'Crop Care',
        details: 'Control weeds early and monitor for insect pests and leaf diseases.',
      },
      {
        title: 'Harvesting',
        details: 'Harvest when most pods are mature and dry. Avoid excessive field losses from shattering.',
      },
      {
        title: 'Common Problems',
        details: 'Rust, leaf spots, pod-feeding insects and poor nodulation.',
      },
    ],
  },
  {
    id: 'beans',
    name: 'Common Beans',
    scientific: 'Phaseolus vulgaris',
    icon: '🫘',
    category: 'Legume',
    description: 'A nutritious food crop grown for its dry seeds and green pods.',
    sections: [
      {
        title: 'Growing Conditions',
        details: 'Prefer moderate temperatures, fertile well-drained soil and reliable moisture.',
      },
      {
        title: 'Planting',
        details: 'Plant with suitable moisture in the soil. Select varieties appropriate for your location and season.',
      },
      {
        title: 'Crop Care',
        details: 'Control weeds early and avoid waterlogging. Monitor for insect pests and diseases.',
      },
      {
        title: 'Harvesting',
        details: 'Harvest dry beans when pods mature and dry. Dry and store seeds properly.',
      },
      {
        title: 'Common Problems',
        details: 'Bean rust, anthracnose, angular leaf spot, aphids and bean stem maggots.',
      },
    ],
  },
  {
    id: 'rice',
    name: 'Rice',
    scientific: 'Oryza sativa',
    icon: '🌾',
    category: 'Cereal',
    description: 'A cereal crop grown under rain-fed lowland and irrigated conditions.',
    sections: [
      {
        title: 'Growing Conditions',
        details: 'Rice requires suitable temperatures and reliable water. Growing conditions depend on whether the crop is upland, rain-fed lowland or irrigated.',
      },
      {
        title: 'Planting',
        details: 'Use suitable varieties and recommended planting methods for the local rice-growing environment.',
      },
      {
        title: 'Crop Care',
        details: 'Manage water levels, control weeds and monitor for pests and diseases.',
      },
      {
        title: 'Harvesting',
        details: 'Harvest when most grains have matured and turned their characteristic mature colour. Dry before storage.',
      },
      {
        title: 'Common Problems',
        details: 'Rice blast, bacterial leaf blight, stem borers, birds and weeds.',
      },
    ],
  },
  {
    id: 'cassava',
    name: 'Cassava',
    scientific: 'Manihot esculenta',
    icon: '🌿',
    category: 'Root and Tuber',
    description: 'A root crop valued for its ability to tolerate periods of low rainfall.',
    sections: [
      {
        title: 'Growing Conditions',
        details: 'Cassava grows in warm conditions and a range of soils, but performs better in well-drained soil.',
      },
      {
        title: 'Planting',
        details: 'Plant healthy stem cuttings when soil moisture is suitable. Choose locally recommended varieties.',
      },
      {
        title: 'Crop Care',
        details: 'Control weeds during establishment and monitor for cassava mosaic disease and other pests.',
      },
      {
        title: 'Harvesting',
        details: 'Harvest according to variety and intended use. Maturity commonly takes several months and varies considerably.',
      },
      {
        title: 'Common Problems',
        details: 'Cassava mosaic disease, cassava brown streak disease, mealybugs and mites.',
      },
    ],
  },
  {
    id: 'pigeon-peas',
    name: 'Pigeon Peas',
    scientific: 'Cajanus cajan',
    icon: '🌱',
    category: 'Legume',
    description: 'A drought-tolerant legume used for food, income and soil improvement.',
    sections: [
      {
        title: 'Growing Conditions',
        details: 'Prefer warm conditions and well-drained soil. Established plants can tolerate dry periods.',
      },
      {
        title: 'Planting',
        details: 'Plant with established rains and follow locally recommended spacing and varieties.',
      },
      {
        title: 'Crop Care',
        details: 'Control weeds during early growth and monitor for pod borers and other pests.',
      },
      {
        title: 'Harvesting',
        details: 'Harvest mature dry pods. Dry seeds properly before storage.',
      },
      {
        title: 'Common Problems',
        details: 'Fusarium wilt, sterility mosaic disease, pod borers and pod-sucking bugs.',
      },
    ],
  },
  {
    id: 'tomatoes',
    name: 'Tomatoes',
    scientific: 'Solanum lycopersicum',
    icon: '🍅',
    category: 'Vegetable',
    description: 'A popular vegetable crop grown in home gardens and commercial farms.',
    sections: [
      {
        title: 'Growing Conditions',
        details: 'Require adequate sunlight, fertile well-drained soil and consistent moisture.',
      },
      {
        title: 'Planting',
        details: 'Raise healthy seedlings and transplant when strong enough. Use recommended spacing for the variety.',
      },
      {
        title: 'Crop Care',
        details: 'Support plants where necessary, control weeds and maintain even soil moisture.',
      },
      {
        title: 'Harvesting',
        details: 'Harvest fruits at the appropriate maturity for the intended market or household use.',
      },
      {
        title: 'Common Problems',
        details: 'Early blight, late blight, bacterial wilt, tomato leaf miner and fruit borers.',
      },
    ],
  },
  {
    id: 'potatoes',
    name: 'Irish Potatoes',
    scientific: 'Solanum tuberosum',
    icon: '🥔',
    category: 'Root and Tuber',
    description: 'A nutritious tuber crop grown in suitable cooler and highland areas.',
    sections: [
      {
        title: 'Growing Conditions',
        details: 'Prefer relatively cool conditions, fertile soil and good drainage.',
      },
      {
        title: 'Planting',
        details: 'Use healthy certified seed tubers where available. Plant at locally recommended spacing.',
      },
      {
        title: 'Crop Care',
        details: 'Earth up plants, control weeds and monitor for late blight and insect pests.',
      },
      {
        title: 'Harvesting',
        details: 'Harvest after the crop matures and the foliage begins to die back. Cure and store tubers appropriately.',
      },
      {
        title: 'Common Problems',
        details: 'Late blight, early blight, bacterial wilt, potato tuber moth and aphids.',
      },
    ],
  },
  {
    id: 'sweet-potatoes',
    name: 'Sweet Potatoes',
    scientific: 'Ipomoea batatas',
    icon: '🍠',
    category: 'Root and Tuber',
    description: 'An important food crop grown for its nutritious storage roots and leaves.',
    sections: [
      {
        title: 'Growing Conditions',
        details: 'Prefer warm conditions and loose, well-drained soil. Avoid prolonged waterlogging.',
      },
      {
        title: 'Planting',
        details: 'Plant healthy vine cuttings in moist soil. Select varieties suitable for your area.',
      },
      {
        title: 'Crop Care',
        details: 'Control weeds during establishment and monitor for sweet potato weevils.',
      },
      {
        title: 'Harvesting',
        details: 'Harvest when storage roots reach suitable size and maturity for the variety and intended use.',
      },
      {
        title: 'Common Problems',
        details: 'Sweet potato weevils, viral diseases, root rot and rodents.',
      },
    ],
  },
];
const categories = [
  'All',
  'Cereal',
  'Legume',
  'Vegetable',
  'Root and Tuber',
];

export default function OfflinePlantLibrary({ onBack }) {
  const [search, setSearch] = useState('');
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [expandedSection, setExpandedSection] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const filteredPlants = plants.filter(plant => {
  const matchesCategory =
    selectedCategory === 'All' ||
    plant.category === selectedCategory;

  const searchText = [
    plant.name,
    plant.scientific,
    plant.category,
    plant.description,
    ...plant.sections.map(section =>
      `${section.title} ${section.details}`
    ),
  ].join(' ').toLowerCase();

  const matchesSearch = searchText.includes(
    search.trim().toLowerCase()
  );

  return matchesCategory && matchesSearch;
});

  const openPlant = plant => {
    setSelectedPlant(plant);
    setExpandedSection(null);
  };

  const closePlant = () => {
    setSelectedPlant(null);
    setExpandedSection(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={selectedPlant ? closePlant : onBack}
        >
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <View style={styles.headerText}>
          <Text style={styles.title}>Offline Plant Library</Text>
          <Text style={styles.subtitle}>
            {selectedPlant ? selectedPlant.name : 'Malawi crop knowledge guide'}
          </Text>
        </View>
      </View>

      {selectedPlant ? (
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.plantHero}>
            <Text style={styles.plantIcon}>{selectedPlant.icon}</Text>
            <Text style={styles.plantName}>{selectedPlant.name}</Text>
            <Text style={styles.scientific}>{selectedPlant.scientific}</Text>
            <Text style={styles.category}>{selectedPlant.category}</Text>
            <Text style={styles.description}>
              {selectedPlant.description}
            </Text>
          </View>

          <Text style={styles.sectionHeading}>Plant Information</Text>

          {selectedPlant.sections.map((section, index) => {
            const expanded = expandedSection === index;

            return (
              <View key={section.title} style={styles.infoCard}>
                <TouchableOpacity
                  style={styles.infoHeader}
                  onPress={() =>
                    setExpandedSection(expanded ? null : index)
                  }
                >
                  <Text style={styles.infoTitle}>{section.title}</Text>
                  <Text style={styles.expandIcon}>
                    {expanded ? '−' : '+'}
                  </Text>
                </TouchableOpacity>

                {expanded && (
                  <Text style={styles.infoText}>
                    {section.details}
                  </Text>
                )}
              </View>
            );
          })}

          <View style={styles.noteCard}>
            <Text style={styles.noteTitle}>Farmer's Note</Text>
            <Text style={styles.noteText}>
              Growing conditions and crop recommendations vary by district,
              soil, altitude, rainfall and crop variety. Consult local
              agricultural extension officers for location-specific advice.
            </Text>
          </View>
        </ScrollView>
      ) : (
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.introCard}>
            <Text style={styles.introTitle}>
              Explore your crops
            </Text>
            <Text style={styles.introText}>
              Learn about common crops grown in Malawi, including their
              growing conditions, planting, crop care, harvesting and
              common problems.
            </Text>
            <Text style={styles.offlineLabel}>
              ✓ Available offline
            </Text>
          </View>

          <Text style={styles.searchLabel}>Search plants</Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Search by crop or scientific name..."
            placeholderTextColor="#91a092"
            value={search}
            onChangeText={text => {
            setSearch(text);
            setSelectedPlant(null);
            setExpandedSection(null);
        }}
          />
          <ScrollView
  horizontal
  showsHorizontalScrollIndicator={false}
  style={styles.categoryScroll}
  contentContainerStyle={styles.categoryContainer}
>
  {categories.map(item => (
    <TouchableOpacity
      key={item}
      style={[
        styles.categoryButton,
        selectedCategory === item && styles.activeCategoryButton,
      ]}
      onPress={() => setSelectedCategory(item)}
      activeOpacity={0.8}
    >
      <Text
        style={[
          styles.categoryButtonText,
          selectedCategory === item && styles.activeCategoryButtonText,
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  ))}
</ScrollView>

          <Text style={styles.countText}>
            {filteredPlants.length} crops available
          </Text>

          {filteredPlants.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyText}>
                No matching crops found. Try another search.
              </Text>
            </View>
          ) : (
            <View style={styles.plantGrid}>
              {filteredPlants.map(plant => (
                <TouchableOpacity
                  key={plant.id}
                  style={styles.plantCard}
                  onPress={() => openPlant(plant)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.cardIcon}>{plant.icon}</Text>
                  <Text style={styles.cardName}>{plant.name}</Text>
                  <Text style={styles.cardScientific}>
                    {plant.scientific}
                  </Text>
                  <Text style={styles.cardCategory}>
                    {plant.category}
                  </Text>
                  <Text style={styles.viewDetails}>
                    View information →
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <Text style={styles.footer}>
            Plant Master • @sagacious
          </Text>
        </ScrollView>
      )}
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
    marginBottom: 18,
  },
  introTitle: {
    color: '#ffffff',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  introText: {
    color: '#e2eee3',
    fontSize: 13,
    lineHeight: 20,
  },
  offlineLabel: {
    color: '#c7e9ca',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 12,
  },
  searchLabel: {
    color: '#1b4930',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 7,
  },
  searchInput: {
    height: 46,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbdacb',
    borderRadius: 10,
    paddingHorizontal: 13,
    color: '#1b4930',
    fontSize: 14,
  },
  countText: {
    color: '#718071',
    fontSize: 12,
    marginTop: 13,
    marginBottom: 10,
  },
  plantGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  plantCard: {
   width: '48%',
   backgroundColor: 'rgba(27, 73, 48, 0.48)',
   borderWidth: 1,
   borderColor: 'rgba(255, 255, 255, 0.22)',
   borderRadius: 14,
   padding: 12,
   marginBottom: 12,
},
  cardIcon: {
    fontSize: 30,
    marginBottom: 8,
  },
  cardName: {
  color: '#ffffff',
  fontSize: 14,
  fontWeight: 'bold',
},

cardScientific: {
  color: '#e0eee3',
  fontSize: 10,
  fontStyle: 'italic',
  marginTop: 4,
},

cardCategory: {
  color: '#d0ebd5',
  fontSize: 11,
  marginTop: 8,
},

viewDetails: {
  color: '#ffffff',
  fontSize: 11,
  fontWeight: 'bold',
  marginTop: 12,
},
  plantHero: {
    backgroundColor: '#1b4930',
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  plantIcon: {
    fontSize: 52,
    marginBottom: 10,
  },
  plantName: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  scientific: {
    color: '#d3e6d5',
    fontSize: 13,
    fontStyle: 'italic',
    marginTop: 5,
  },
  category: {
    color: '#c4e5c8',
    fontSize: 12,
    marginTop: 8,
    fontWeight: 'bold',
  },
  description: {
    color: '#e2eee3',
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 12,
  },
  sectionHeading: {
    color: '#1b4930',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#e0e9df',
    marginBottom: 10,
    padding: 14,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  infoTitle: {
    color: '#1b4930',
    fontSize: 14,
    fontWeight: 'bold',
    flex: 1,
  },
  expandIcon: {
    color: '#1b4930',
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  infoText: {
    color: '#526353',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 12,
  },
  noteCard: {
    backgroundColor: '#e5f0e4',
    borderRadius: 12,
    padding: 15,
    marginTop: 10,
  },
  noteTitle: {
    color: '#1b4930',
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 7,
  },
  noteText: {
    color: '#455449',
    fontSize: 12,
    lineHeight: 19,
  },
  emptyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    color: '#718071',
    fontSize: 13,
    textAlign: 'center',
  },
  categoryScroll: {
  marginTop: 15,
  marginBottom: 5,
},

categoryContainer: {
  paddingRight: 5,
},

categoryButton: {
  backgroundColor: 'rgba(27, 73, 48, 0.12)',
  borderWidth: 1,
  borderColor: 'rgba(27, 73, 48, 0.25)',
  borderRadius: 20,
  paddingHorizontal: 15,
  paddingVertical: 9,
  marginRight: 8,
},

activeCategoryButton: {
  backgroundColor: 'rgba(27, 73, 48, 0.75)',
  borderColor: '#1b4930',
},

categoryButtonText: {
  color: '#1b4930',
  fontSize: 12,
  fontWeight: '600',
},

activeCategoryButtonText: {
  color: '#ffffff',
},
  footer: {
    textAlign: 'center',
    color: '#8a9a8a',
    fontSize: 11,
    marginTop: 22,
  },
});

