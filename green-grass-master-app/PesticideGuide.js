
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

const categories = [
  'All',
  'Insecticides',
  'Fungicides',
  'Herbicides',
  'Acaricides',
];

const products = [
  {
    name: 'ACCLIMA 240 EC',
    category: 'Insecticides',
    manufacturer: 'AECI Limited',
    registration: 'MW/PCB/2021/1075',
    market: 'Malawi label supplied',
    formulation: 'Emulsifiable concentrate (EC)',
    active: 'Acetamiprid 150 g/L + Indoxacarb 90 g/L',
    crops: 'Apples and tomatoes',
    pests: 'Codling moth larvae on apples; African bollworm larvae and aphids on tomatoes.',
    withholding: 'Apples: 14 days. Tomatoes: 3 days.',
    application: 'Follow the crop-specific instructions on the complete product label.',
    safety: 'Flammable. Harmful if swallowed or inhaled. Can irritate skin and eyes and may cause allergic skin reactions, dizziness and other health effects.',
    precautions: 'Wear protective gloves, clothing and eye/face protection. Avoid breathing spray mist or vapour. Keep away from flames and heat. Prevent contamination of water, food and feed.',
    labelNote: 'The label includes resistance-management instructions. Printed registration does not independently confirm current registration status.',
    source: 'Uploaded ACCLIMA 240 EC label.',
  },
  {
    name: 'BARRIER 450 SC',
    category: 'Fungicides',
    manufacturer: 'Plaaskem (Pty) Ltd',
    registration: 'MW/PCB/2016/0754',
    market: 'Malawi label supplied',
    formulation: 'Suspension concentrate (SC)',
    active: 'Maneb 325 g/L + Procymidone 125 g/L + Zinc oxide 4.7 g/L',
    crops: 'Potatoes and tomatoes',
    pests: 'Early blight and late blight on potatoes; early blight, late blight and Septoria leaf spot on tomatoes.',
    withholding: 'Check the complete product label for the applicable crop-specific period.',
    application: 'Follow the crop-specific spray instructions on the complete product label.',
    safety: 'Avoid inhaling fumes or spray mist. Prevent contact with skin and eyes.',
    precautions: 'Use the protective equipment specified on the label. Avoid spray drift and contamination of rivers, dams and other water sources. Clean equipment and dispose of containers as directed.',
    labelNote: 'The label includes crop-specific application instructions and resistance-management guidance.',
    source: 'Uploaded Barrier 450 SC - Malawi label.',
  },
  {
    name: 'ACE 750 SP',
    category: 'Insecticides',
    manufacturer: 'ATS',
    registration: 'Not confirmed for Malawi',
    market: 'Zambia label supplied',
    formulation: 'Soluble powder (SP)',
    active: 'Acephate 750 g/kg',
    crops: 'Crops listed on the supplied Zambia label include avocados, apples, pears, cabbage, macadamias, potatoes and tobacco.',
    pests: 'Insect pests specified for each crop in the original label.',
    withholding: 'Use the crop-specific withholding period on the original label. Do not assume the Zambia instructions apply in Malawi.',
    application: 'Follow the original label instructions for the relevant crop and pest.',
    safety: 'Follow all label warnings. Avoid exposure during mixing and spraying.',
    precautions: 'Use the protective equipment stated on the label. Prevent contamination of food, feed and water. Observe all label disposal instructions.',
    labelNote: 'Foreign-market label. Malawi registration and approved uses have not been confirmed.',
    source: 'Uploaded Ace 750 SP - ATS - Zambia label.',
  },
  {
    name: 'FLOWABLE SULPHUR',
    category: 'Fungicides',
    manufacturer: 'Nulandis, a division of AECI Limited',
    registration: 'Not confirmed for Malawi',
    market: 'Zimbabwe label supplied',
    formulation: 'Suspension concentrate',
    active: 'Sulfur 700 g/L',
    crops: 'Apples, pears, avocados, beans, citrus, cucurbits, grapevines, ornamentals, peaches, plums, apricots, peas and tomatoes, as specified on the label.',
    pests: 'Powdery mildew, certain fungal diseases, mites and thrips. Specific crop and pest combinations vary.',
    withholding: 'The label states 4–6 weeks for wine and table grapes in its general warning, while its grapevine directions also give crop-specific restrictions. Consult the complete label.',
    application: 'Mix and apply as a spray according to the crop-specific label directions. Do not use on crops or cultivars identified as sulfur-sensitive.',
    safety: 'Harmful if swallowed and may cause skin irritation. Do not apply above 32°C.',
    precautions: 'Avoid inhaling spray mist and contact with eyes. Wear rubber gloves and a face shield when handling concentrate. Keep away from food, feed and water. Avoid drift.',
    labelNote: 'Do not apply to muskmelons or cucumbers according to the supplied label. Do not use mineral oil on citrus within four weeks after sulfur application.',
    source: 'Uploaded Flowable Sulphur - ATS - Zimbabwe label.',
  },
  {
    name: 'DYNAMEC 1.8 EC',
    category: 'Acaricides',
    manufacturer: 'Syngenta Crop Protection',
    registration: 'TPRI approval stated on supplied label; Malawi registration not confirmed',
    market: 'Tanzania label supplied',
    formulation: 'Emulsifiable concentrate (EC)',
    active: 'Abamectin 18 g/L',
    crops: 'Ornamentals, cucurbits, brassicas and tomatoes, as listed on the supplied label.',
    pests: 'Two-spotted spider mites, Agromyzid leafminers, flower thrips and diamond-back moth, depending on crop.',
    withholding: 'Cucurbits: 7 days. Brassicas: 3 days. Tomatoes: 3 days. Ornamentals: no period stated in the supplied table.',
    application: 'The label describes contact and translaminar activity. Crop-specific spray instructions and coverage requirements must be followed.',
    safety: 'WHO Class II, moderately hazardous. Harmful. Very toxic to bees.',
    precautions: 'Wear protective clothing. Avoid contact with skin, eyes and clothing and do not inhale vapour or spray mist. Do not spray while bees are actively foraging. Protect water sources and keep livestock out of treated areas.',
    labelNote: 'The label advises keeping greenhouse pollination bees in their hives for 24 hours after application. Malawi registration is not established by TPRI approval.',
    source: 'Uploaded Dynamec 1.8 EC label.',
  },
  {
    name: 'BASELINE 960 EC',
    category: 'Herbicides',
    manufacturer: 'UPL South Africa (Pty) Ltd',
    registration: 'South African registration stated on label',
    market: 'South Africa label supplied',
    formulation: 'Emulsifiable concentrate (EC)',
    active: 'S-metolachlor 960 g/L',
    crops: 'Maize, dry beans, groundnuts, sunflower, green beans, cotton, lupins and sugarcane; soybeans in the summer rainfall region.',
    pests: 'Annual grasses and yellow nutsedge under the conditions stated on the label. Some broadleaf weeds have variable control.',
    withholding: 'Check the complete label. No general withholding period is provided in the inspected label section.',
    application: 'Primarily post-plant pre-emergence application. The supplied label also describes limited post-emergence use in maize under specific conditions.',
    safety: 'Combustible liquid. Harmful if swallowed or inhaled. Causes skin irritation and serious eye damage. Very toxic to aquatic life.',
    precautions: 'Keep away from ignition sources. Wear protective gloves, clothing and eye/face protection. Avoid breathing spray mist. Prevent contamination of water.',
    labelNote: 'Important: the label specifically says not to apply as a pre-emergence treatment on maize. Follow all soil and crop restrictions.',
    source: 'Uploaded Baseline 960 EC label, South Africa.',
  },
  {
    name: 'RESCUE',
    category: 'Herbicides',
    manufacturer: 'See registration holder details on supplied label',
    registration: 'South African registration stated on label',
    market: 'South Africa label supplied',
    formulation: 'See complete product label',
    active: 'MCPA potassium salt',
    crops: 'The supplied label includes crops and sites such as maize, potatoes, sugarcane, wheat, grain sorghum, established grass pastures and lawns.',
    pests: 'Broadleaf weeds and certain grasses. Weed control depends on species and growth stage.',
    withholding: 'Check the complete product label for the relevant crop and use.',
    application: 'The label describes pre-emergence and post-emergence uses, with crop-specific instructions. Application may be by ground equipment or approved aerial application.',
    safety: 'Prolonged exposure may irritate the nose and throat. Sleepiness and stiffness are listed as possible symptoms.',
    precautions: 'Wear rubber gloves and a face shield when handling concentrate. Avoid spray drift onto susceptible broadleaf crops. Avoid inhalation and contact with skin and eyes.',
    labelNote: 'The supplied label identifies Rescue as a group 4 herbicide. Follow its crop, weed and application restrictions.',
    source: 'Uploaded Rescue product label, South Africa.',
  },
  {
    name: 'THAT FLOWABLE SULFUR',
    category: 'Fungicides',
    manufacturer: 'Stoller Enterprises, Inc.',
    registration: 'US EPA Reg. No. 57538-5',
    market: 'United States EPA label supplied',
    formulation: 'Flowable sulfur',
    active: 'Sulfur 52% (6 lb sulfur per US gallon)',
    crops: 'Crop uses are listed in the full US label.',
    pests: 'Sulfur product. Consult the complete label for the specific crop, disease or pest uses.',
    withholding: 'Check the crop-specific directions in the full label.',
    application: 'Follow the full US EPA label and its agricultural or non-agricultural use requirements.',
    safety: 'Caution. Harmful if swallowed, inhaled or absorbed through skin.',
    precautions: 'Wear long sleeves, long pants, chemical-resistant gloves, shoes and socks, and protective eyewear. Avoid breathing mist and contact with skin and eyes. Do not apply directly to water.',
    labelNote: 'This is a separate product from Flowable Sulphur 700 g/L. Its US EPA registration does not establish approval for Malawi.',
    source: 'Uploaded THAT Flowable Sulfur US EPA label.',
  },
];

const getSearchText = (product) =>
  Object.values(product).join(' ').toLowerCase();

const getCategoryColor = (category) => {
  switch (category) {
    case 'Insecticides':
      return '#F5A623';
    case 'Fungicides':
      return '#55B8E8';
    case 'Herbicides':
      return '#A78BFA';
    case 'Acaricides':
      return '#F472B6';
    default:
      return '#9bdc62';
  }
};

const DetailSection = ({ title, children, accent = false }) => (
  <View style={styles.detailSection}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <Text style={[styles.sectionValue, accent && styles.accentValue]}>
      {children}
    </Text>
  </View>
);


export default function PesticideGuide({ onBack }) {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === 'All' || product.category === category;

    const matchesSearch =
      getSearchText(product).includes(search.trim().toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity
           style={styles.backButton}
            onPress={onBack}
             activeOpacity={0.7}
          >
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.heading}>PESTICIDE GUIDE</Text>
        <Text style={styles.subtitle}>
          Agricultural pesticide information from supplied product labels.
        </Text>

        <TextInput
          style={styles.search}
          placeholder="Search products, ingredients, crops or pests"
          placeholderTextColor="#71816f"
          value={search}
          onChangeText={(text) => {
          setSearch(text);
          setSelected(null);
         }}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categories}
        >
          {categories.map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.categoryButton,
                category === item && styles.activeCategory,
              ]}
              onPress={() => {
                setCategory(item);
                setSelected(null);
              }}
            >
              <Text
                style={[
                  styles.categoryText,
                  category === item && styles.activeCategoryText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        
{selected ? (
  <View style={styles.detailCard}>
        <TouchableOpacity
      style={styles.detailBack}
      onPress={() => setSelected(null)}
    >
      <Text style={styles.detailBackText}>‹ BACK TO PRODUCTS</Text>
    </TouchableOpacity>

    <View
      style={[
        styles.detailBadge,
        { backgroundColor: getCategoryColor(selected.category) },
      ]}
    >
      <Text style={styles.badgeText}>{selected.category}</Text>
    </View>

    <Text style={styles.detailName}>{selected.name}</Text>
    <Text style={styles.detailMarket}>{selected.market}</Text>

    <View style={styles.activeBox}>
      <Text style={styles.activeHeading}>ACTIVE INGREDIENTS</Text>
      <Text style={styles.activeText}>{selected.active}</Text>
    </View>

    <Text style={styles.groupHeading}>PRODUCT INFORMATION</Text>

    <DetailSection title="Manufacturer / Registration holder">
      {selected.manufacturer}
    </DetailSection>

    <DetailSection title="Registration information">
      {selected.registration}
    </DetailSection>

    <DetailSection title="Formulation">
      {selected.formulation}
    </DetailSection>

    <Text style={styles.groupHeading}>CROP AND PEST INFORMATION</Text>

    <DetailSection title="Crops listed on label">
      {selected.crops}
    </DetailSection>

    <DetailSection title="Pests, diseases or weeds">
      {selected.pests}
    </DetailSection>

    <Text style={styles.groupHeading}>APPLICATION INFORMATION</Text>

    <DetailSection title="Application instructions">
      {selected.application}
    </DetailSection>

    <DetailSection title="Withholding period">
      {selected.withholding}
    </DetailSection>

    <View style={styles.safetyBox}>
      <Text style={styles.safetyHeading}>⚠ SAFETY WARNINGS</Text>
      <Text style={styles.safetyText}>{selected.safety}</Text>

      <View style={styles.safetyDivider} />

      <Text style={styles.safetySubheading}>PRECAUTIONS</Text>
      <Text style={styles.safetyText}>{selected.precautions}</Text>
    </View>

    <DetailSection title="Additional label information">
      {selected.labelNote}
    </DetailSection>

    <DetailSection title="Information source">
      {selected.source}
    </DetailSection>

    <View style={styles.importantBox}>
      <Text style={styles.importantHeading}>IMPORTANT NOTICE</Text>
      <Text style={styles.importantText}>
        This entry summarises a supplied product label. It does not
        confirm current Malawi registration or permission to use the
        product in Malawi. Always check the latest official registration
        and complete current product label before purchase or use.
      </Text>
    </View>

    <TouchableOpacity
      style={styles.closeButton}
      onPress={() => setSelected(null)}
    >
      <Text style={styles.closeText}>BACK TO PRODUCTS</Text>
    </TouchableOpacity>
  </View>
) : (
  filteredProducts.map((product) => (
    <TouchableOpacity
      key={product.name}
      style={styles.productCard}
      activeOpacity={0.85}
      onPress={() => setSelected(product)}
    >
      <View style={styles.cardTopRow}>
        <View
          style={[
            styles.categoryBadge,
            { backgroundColor: getCategoryColor(product.category) },
          ]}
        >
          <Text style={styles.badgeText}>{product.category}</Text>
        </View>
        <Text style={styles.cardArrow}>›</Text>
      </View>

      <Text style={styles.productName}>{product.name}</Text>

      <Text style={styles.cardLabel}>ACTIVE INGREDIENTS</Text>
      <Text style={styles.productDescription}>{product.active}</Text>

      <View style={styles.cardDivider} />

      <Text style={styles.cardLabel}>
        TARGET PESTS / DISEASES / WEEDS
      </Text>
      <Text style={styles.productDescription} numberOfLines={3}>
        {product.pests}
      </Text>

      <Text style={styles.marketText}>{product.market}</Text>

      <Text style={styles.openText}>VIEW FULL INFORMATION →</Text>
    </TouchableOpacity>
  ))
)}


        {!selected && filteredProducts.length === 0 && (
          <Text style={styles.empty}>
            No matching products found.
          </Text>
        )}

        <Text style={styles.warning}>
          EDUCATIONAL GUIDE ONLY: This is not a spraying prescription.
          Product registration and approved uses can change. Do not use
          a product on a crop or pest unless the current official label
          and Malawi registration permit that use.
        </Text>

        <Text style={styles.footer}>Plant Master - @sagacious</Text>
      </ScrollView>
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
    paddingBottom: 40,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#1b4930',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  backIcon: {
    color: '#ffffff',
    fontSize: 34,
    lineHeight: 38,
    fontWeight: 'bold',
  },
  heading: {
    color: '#ffffff',
    fontSize: 27,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 1,
  },
  subtitle: {
    color: '#c5ddcb',
    textAlign: 'center',
    marginVertical: 12,
    fontSize: 13,
    lineHeight: 20,
  },
  search: {
    backgroundColor: '#f2f8ed',
    color: '#153b22',
    padding: 15,
    borderRadius: 14,
    marginVertical: 14,
    fontSize: 14,
  },
  categories: {
    marginBottom: 18,
  },
  categoryButton: {
    backgroundColor: '#1b4930',
    paddingVertical: 11,
    paddingHorizontal: 15,
    borderRadius: 22,
    marginRight: 8,
  },
  activeCategory: {
    backgroundColor: '#9bdc62',
  },
  categoryText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  activeCategoryText: {
    color: '#12331e',
  },
  productCard: {
    backgroundColor: '#174c2d',
    padding: 18,
    borderRadius: 18,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#326b43',
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    color: '#102d1b',
    fontWeight: '900',
    fontSize: 11,
  },
  cardArrow: {
    color: '#c8f59b',
    fontSize: 29,
    fontWeight: 'bold',
  },
  productName: {
    color: '#ffffff',
    fontSize: 19,
    fontWeight: '900',
    marginBottom: 14,
  },
  cardLabel: {
    color: '#9bdc62',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
    marginBottom: 5,
  },
  productDescription: {
    color: '#e7f2e9',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 3,
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#376b48',
    marginVertical: 13,
  },
  marketText: {
    color: '#b9d3bf',
    fontSize: 11,
    marginTop: 14,
  },
  openText: {
    color: '#9bdc62',
    fontWeight: '900',
    marginTop: 15,
    fontSize: 12,
    letterSpacing: 0.5,
  },
  detailCard: {
    backgroundColor: '#174c2d',
    padding: 17,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#326b43',
  },
  detailBack: {
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  detailBackText: {
    color: '#9bdc62',
    fontSize: 13,
    fontWeight: 'bold',
  },
  detailBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    marginBottom: 12,
  },
  detailName: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 7,
  },
  detailMarket: {
    color: '#b9d3bf',
    fontSize: 12,
    marginBottom: 18,
  },
  activeBox: {
    backgroundColor: '#235b36',
    padding: 16,
    borderRadius: 13,
    borderLeftWidth: 4,
    borderLeftColor: '#9bdc62',
    marginBottom: 20,
  },
  activeHeading: {
    color: '#9bdc62',
    fontSize: 11,
    fontWeight: '900',
    marginBottom: 8,
  },
  activeText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
    lineHeight: 23,
  },
  groupHeading: {
    color: '#9bdc62',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: 19,
    marginBottom: 8,
    paddingBottom: 9,
    borderBottomWidth: 1,
    borderBottomColor: '#376b48',
  },
  detailSection: {
    backgroundColor: '#1b5432',
    padding: 13,
    borderRadius: 11,
    marginTop: 8,
  },
  sectionTitle: {
    color: '#a9df7d',
    fontWeight: 'bold',
    fontSize: 12,
    marginBottom: 7,
  },
  sectionValue: {
    color: '#ffffff',
    fontSize: 13,
    lineHeight: 21,
  },
  accentValue: {
    color: '#c8f59b',
    fontWeight: 'bold',
  },
  safetyBox: {
    backgroundColor: '#503b20',
    padding: 16,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#a47b37',
    marginTop: 20,
  },
  safetyHeading: {
    color: '#ffd27a',
    fontSize: 14,
    fontWeight: '900',
    marginBottom: 12,
  },
  safetySubheading: {
    color: '#ffd27a',
    fontSize: 12,
    fontWeight: '900',
    marginBottom: 8,
  },
  safetyText: {
    color: '#fff3d8',
    fontSize: 13,
    lineHeight: 21,
  },
  safetyDivider: {
    height: 1,
    backgroundColor: '#8b6939',
    marginVertical: 14,
  },
  importantBox: {
    backgroundColor: '#3c3020',
    borderWidth: 1,
    borderColor: '#a47b37',
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
  },
  importantHeading: {
    color: '#ffd27a',
    fontWeight: '900',
    fontSize: 12,
    marginBottom: 8,
  },
  importantText: {
    color: '#fff3d8',
    fontSize: 12,
    lineHeight: 20,
  },
  closeButton: {
    backgroundColor: '#9bdc62',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  closeText: {
    color: '#12331e',
    fontWeight: '900',
    fontSize: 13,
  },
  empty: {
    color: '#ffffff',
    textAlign: 'center',
    marginTop: 25,
  },
  warning: {
    color: '#ffe6a3',
    backgroundColor: 'rgba(120, 80, 10, 0.25)',
    padding: 14,
    borderRadius: 12,
    marginTop: 18,
    lineHeight: 20,
    fontSize: 12,
  },
  footer: {
    color: '#ffffff',
    textAlign: 'center',
    marginTop: 22,
    opacity: 0.6,
  },
});
