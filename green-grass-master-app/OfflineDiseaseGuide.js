
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

const diseases = [
  {
    name: 'Maize Streak Disease',
    crop: 'Maize',
    category: 'Viral disease',
    symptoms: 'Yellow or pale streaks running along the leaves. Plants may become stunted and produce smaller cobs.',
    cause: 'Maize streak virus, transmitted mainly by leafhoppers.',
    prevention: 'Plant recommended varieties with resistance where available. Remove volunteer maize and grass weeds that can harbour the virus. Plant at the recommended time.',
    management: 'Remove severely affected plants where practical. Control grass weeds and seek local extension advice on suitable resistant varieties.',
  },
  {
    name: 'Grey Leaf Spot',
    crop: 'Maize',
    category: 'Fungal disease',
    symptoms: 'Long, rectangular grey or brown lesions between the leaf veins. Severe infection can cause leaves to dry prematurely.',
    cause: 'A fungal disease favoured by prolonged leaf wetness and humid conditions.',
    prevention: 'Use tolerant varieties, rotate crops, manage crop residues and maintain good field sanitation.',
    management: 'Monitor fields early. Seek extension advice if the disease spreads. Any fungicide must be registered for the crop and disease and used according to its label.',
  },
  {
    name: 'Groundnut Rosette Disease',
    crop: 'Groundnuts',
    category: 'Viral disease',
    symptoms: 'Plants become stunted, with small leaves that may show yellowing or a bushy appearance. Pod production can be reduced.',
    cause: 'Groundnut rosette virus complex, spread by aphids.',
    prevention: 'Plant early with the established rains, use recommended resistant varieties and remove volunteer groundnut plants.',
    management: 'Remove severely infected plants where practical. Monitor aphids and follow local extension recommendations.',
  },
  {
    name: 'Groundnut Leaf Spot',
    crop: 'Groundnuts',
    category: 'Fungal disease',
    symptoms: 'Brown or dark spots appear on leaves. In severe cases, leaves turn yellow and fall early.',
    cause: 'Fungal pathogens responsible for early and late leaf spot.',
    prevention: 'Rotate crops, use healthy seed, manage infected crop residues and select tolerant varieties.',
    management: 'Monitor the crop regularly. Seek local advice on appropriate disease control options.',
  },
  {
    name: 'Tomato Late Blight',
    crop: 'Tomatoes',
    category: 'Oomycete disease',
    symptoms: 'Water-soaked patches develop on leaves and become brown. White growth may appear underneath leaves during humid weather. Fruits may develop firm, brown lesions.',
    cause: 'Phytophthora infestans, favoured by cool, wet conditions.',
    prevention: 'Use healthy seedlings, provide good spacing and airflow, avoid prolonged leaf wetness and remove infected plant material.',
    management: 'Remove affected material where practical. Seek prompt extension advice because the disease can spread quickly.',
  },
  {
    name: 'Tomato Early Blight',
    crop: 'Tomatoes',
    category: 'Fungal disease',
    symptoms: 'Brown leaf spots with circular rings, often beginning on older leaves. Leaves may yellow and fall.',
    cause: 'Alternaria fungal pathogens.',
    prevention: 'Rotate crops, avoid wetting foliage unnecessarily, use healthy seedlings and remove infected crop residues.',
    management: 'Remove severely affected leaves where practical and seek advice on suitable disease control measures.',
  },
  {
    name: 'Cassava Mosaic Disease',
    crop: 'Cassava',
    category: 'Viral disease',
    symptoms: 'Leaves show irregular green and yellow mosaic patterns. Plants may have distorted leaves and reduced growth.',
    cause: 'Cassava mosaic viruses, spread through infected planting cuttings and whiteflies.',
    prevention: 'Use clean, disease-free planting material and recommended resistant varieties. Inspect cuttings before planting.',
    management: 'Remove infected plants where practical and obtain clean planting material from a reliable source.',
  },
  {
    name: 'Cassava Brown Streak Disease',
    crop: 'Cassava',
    category: 'Viral disease',
    symptoms: 'Yellowing or vein-associated symptoms may appear on leaves. Brown, dry patches can develop inside storage roots.',
    cause: 'Cassava brown streak viruses, spread through infected cuttings and whiteflies.',
    prevention: 'Use clean planting material and resistant or tolerant varieties recommended for the area.',
    management: 'Avoid using cuttings from affected plants. Remove infected plants where practical and consult an extension officer.',
  },
  {
    name: 'Bean Rust',
    crop: 'Common Beans',
    category: 'Fungal disease',
    symptoms: 'Small reddish-brown powdery pustules appear on leaves. Severe infection can cause yellowing and premature leaf loss.',
    cause: 'Uromyces appendiculatus, a fungal pathogen.',
    prevention: 'Use healthy seed, rotate crops, remove infected residues and provide adequate plant spacing.',
    management: 'Monitor plants regularly and seek local advice on suitable control options.',
  },
  {
    name: 'Rice Blast',
    crop: 'Rice',
    category: 'Fungal disease',
    symptoms: 'Diamond-shaped leaf lesions with grey centres and brown edges. Infection may also affect the neck of the rice panicle.',
    cause: 'Magnaporthe oryzae, a fungal pathogen.',
    prevention: 'Use recommended resistant varieties, healthy seed, balanced crop nutrition and good field management.',
    management: 'Monitor the crop and seek extension advice when symptoms appear, especially around flowering.',
  },
];

const cropCategories = [
  'All',
  'Maize',
  'Groundnuts',
  'Tomatoes',
  'Cassava',
  'Common Beans',
  'Rice',
];

export default function OfflineDiseaseGuide({ onBack }) {
  const [search, setSearch] = useState('');
  const [selectedCrop, setSelectedCrop] = useState('All');
  const [expandedDisease, setExpandedDisease] = useState(null);

  const filteredDiseases = useMemo(() => {
    const term = search.trim().toLowerCase();

    return diseases.filter((disease) => {
      const matchesCrop =
        selectedCrop === 'All' || disease.crop === selectedCrop;

      const matchesSearch =
        !term ||
        disease.name.toLowerCase().includes(term) ||
        disease.crop.toLowerCase().includes(term) ||
        disease.category.toLowerCase().includes(term) ||
        disease.symptoms.toLowerCase().includes(term);

      return matchesCrop && matchesSearch;
    });
  }, [search, selectedCrop]);

  const renderDetail = (label, value) => (
    <View style={styles.detailBlock}>
      <Text style={styles.detailTitle}>{label}</Text>
      <Text style={styles.detailText}>{value}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
          activeOpacity={0.8}
        >
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>

        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Plant Diseases Guide</Text>
          <Text style={styles.headerSubtitle}>
            Offline disease identification and management
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.introCard}>
          <Text style={styles.introTitle}>Protect Your Crops</Text>
          <Text style={styles.introText}>
            Learn about common crop diseases, their symptoms, causes,
            prevention and management. This guide works offline.
          </Text>
        </View>

        <TextInput
          style={styles.searchInput}
          placeholder="Search diseases, crops or symptoms..."
          placeholderTextColor="#888"
          value={search}
          onChangeText={setSearch}
        />

        <Text style={styles.sectionTitle}>Filter by Crop</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
        >
          {cropCategories.map((crop) => (
            <TouchableOpacity
              key={crop}
              style={[
                styles.categoryButton,
                selectedCrop === crop && styles.activeCategory,
              ]}
              onPress={() => setSelectedCrop(crop)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCrop === crop && styles.activeCategoryText,
                ]}
              >
                {crop}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.resultsText}>
          {filteredDiseases.length} disease
          {filteredDiseases.length === 1 ? '' : 's'} found
        </Text>

        {filteredDiseases.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No diseases found</Text>
            <Text style={styles.emptyText}>
              Try another search term or select a different crop.
            </Text>
          </View>
        ) : (
          filteredDiseases.map((disease) => {
            const isExpanded = expandedDisease === disease.name;

            return (
              <View key={disease.name} style={styles.diseaseCard}>
                <TouchableOpacity
                  style={styles.diseaseHeader}
                  onPress={() =>
                    setExpandedDisease(
                      isExpanded ? null : disease.name
                    )
                  }
                  activeOpacity={0.75}
                >
                  <View style={styles.diseaseHeading}>
                    <Text style={styles.diseaseName}>
                      {disease.name}
                    </Text>
                    <Text style={styles.diseaseMeta}>
                      {disease.crop} • {disease.category}
                    </Text>
                  </View>

                  <Text style={styles.expandIcon}>
                    {isExpanded ? '−' : '+'}
                  </Text>
                </TouchableOpacity>

                {isExpanded && (
                  <View style={styles.diseaseDetails}>
                    {renderDetail('Symptoms', disease.symptoms)}
                    {renderDetail('Cause', disease.cause)}
                    {renderDetail('Prevention', disease.prevention)}
                    {renderDetail('Management', disease.management)}
                  </View>
                )}
              </View>
            );
          })
        )}

        <View style={styles.warningCard}>
          <Text style={styles.warningTitle}>Important Agricultural Advice</Text>
          <Text style={styles.warningText}>
            Similar symptoms can be caused by different diseases,
            pests, nutrient deficiencies or environmental conditions.
            This guide provides preliminary information, not a confirmed
            diagnosis. Consult an agricultural extension officer when
            uncertain.
          </Text>
          <Text style={styles.warningText}>
            If pesticides are considered, use only products currently
            registered for the intended crop and purpose. Always follow
            the product label and local safety guidance.
          </Text>
        </View>

        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7F2',
  },
  header: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E3E9E2',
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
  backArrow: {
    color: '#FFFFFF',
    fontSize: 34,
    lineHeight: 38,
    fontWeight: 'bold',
    marginTop: -3,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#183D29',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#718073',
    marginTop: 3,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  introCard: {
    backgroundColor: '#1B4930',
    borderRadius: 14,
    padding: 18,
    marginTop: 18,
    marginBottom: 16,
  },
  introTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 7,
  },
  introText: {
    color: '#E5F1E8',
    fontSize: 13,
    lineHeight: 20,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE5DC',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: '#243629',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#24452E',
    marginTop: 20,
    marginBottom: 10,
  },
  categoryScroll: {
    flexGrow: 0,
  },
  categoryButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D8E2D8',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 9,
    marginRight: 8,
  },
  activeCategory: {
    backgroundColor: '#1B4930',
    borderColor: '#1B4930',
  },
  categoryText: {
    color: '#38513D',
    fontSize: 12,
    fontWeight: '600',
  },
  activeCategoryText: {
    color: '#FFFFFF',
  },
  resultsText: {
    color: '#718073',
    fontSize: 12,
    marginTop: 18,
    marginBottom: 9,
  },
  diseaseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E1E9E0',
    marginBottom: 11,
    overflow: 'hidden',
  },
  diseaseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  diseaseHeading: {
    flex: 1,
  },
  diseaseName: {
    color: '#21452D',
    fontSize: 15,
    fontWeight: 'bold',
  },
  diseaseMeta: {
    color: '#7A887B',
    fontSize: 11,
    marginTop: 5,
  },
  expandIcon: {
    color: '#1B4930',
    fontSize: 25,
    fontWeight: 'bold',
    paddingLeft: 12,
  },
  diseaseDetails: {
    borderTopWidth: 1,
    borderTopColor: '#EDF1EC',
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  detailBlock: {
    marginVertical: 9,
  },
  detailTitle: {
    color: '#27623B',
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  detailText: {
    color: '#4E5C50',
    fontSize: 13,
    lineHeight: 20,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 22,
    alignItems: 'center',
    marginTop: 10,
  },
  emptyTitle: {
    color: '#24452E',
    fontSize: 15,
    fontWeight: 'bold',
  },
  emptyText: {
    color: '#718073',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 7,
  },
  warningCard: {
    backgroundColor: '#FFF7E6',
    borderColor: '#EBD7A8',
    borderWidth: 1,
    borderRadius: 12,
    padding: 15,
    marginTop: 16,
  },
  warningTitle: {
    color: '#79551A',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  warningText: {
    color: '#705D3C',
    fontSize: 12,
    lineHeight: 19,
    marginBottom: 8,
  },
  bottomSpace: {
    height: 30,
  },
});

