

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
  'Nematicides',
];

const products = [
  {
    name: 'Acclima 240 EC',
    category: 'Insecticides',
    active: 'Acetamiprid 150 g/L + Indoxacarb 90 g/L',
    registration: 'MW/PCB/2021/1075',
    uses: 'Controls pests including aphids, fall armyworm, diamondback moth, whiteflies and bollworms on crops listed on its label.',
  },
  {
    name: 'ACE 750 SP',
    category: 'Insecticides',
    active: 'Acephate 750 g/kg',
    registration: 'MW/PCB/2018/R/0119',
    uses: 'Controls various crop pests including aphids, thrips, cutworms and diamondback moth on specified crops.',
  },
  {
    name: 'Barrier 450 SC',
    category: 'Fungicides',
    active: 'Maneb 325 g/L + Procymidone 125 g/L + Zinc oxide 4.7 g/L',
    registration: 'MW/PCB/2021/R/0754',
    uses: 'Listed for management of early blight, late blight and Septoria leaf spot on tomatoes and potatoes.',
  },
  {
    name: 'Mycoguard',
    category: 'Fungicides',
    active: 'Chlorothalonil 720 g/L',
    registration: 'MW/PCB/2015/0686',
    uses: 'Preventative fungicide for fungal diseases on specified crops including tomatoes, potatoes and groundnuts.',
  },
  {
    name: 'Defender 250 EC',
    category: 'Fungicides',
    active: 'Difenoconazole 250 g/L',
    registration: 'MW/PCB/2015/0688',
    uses: 'Systemic fungicide listed for fungal disease management on beans, soybeans, tomatoes, groundnuts and citrus.',
  },
  {
    name: 'Baseline 960',
    category: 'Herbicides',
    active: 'S-Metolachlor 960 g/L',
    registration: 'MW/PCB/2016/0801',
    uses: 'Pre-emergence control of annual grasses and yellow nutsedge on specified crops.',
  },
  {
    name: 'Rescue',
    category: 'Herbicides',
    active: 'MCPA 400 g/L',
    registration: 'MW/PCB/2015/0687',
    uses: 'Selective herbicide listed for control of mainly broadleaf weeds and certain grasses in crops.',
  },
  {
    name: 'Dynamec 018 EC',
    category: 'Acaricides',
    active: 'Abamectin 18 g/L',
    registration: 'MW/PCB/2014/R/0303',
    uses: 'Insecticide and acaricide listed for control of motile mite stages and certain insect pests on specified crops.',
  },
  {
    name: 'Flowable Sulphur 700 SC',
    category: 'Acaricides',
    active: 'Sulphur 700 g/L',
    registration: 'Check current product label',
    uses: 'Listed as a fungicide and acaricide for powdery mildew and specified mite problems.',
  },
];

export default function PesticideGuide({ onBack }) {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === 'All' || product.category === category;

    const text =
      `${product.name} ${product.active} ${product.uses}`.toLowerCase();

    return matchesCategory && text.includes(search.toLowerCase());
  });

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.heading}>PESTICIDE GUIDE</Text>
        <Text style={styles.subtitle}>
          Common agricultural pesticides and their uses.
        </Text>

        <TextInput
          style={styles.search}
          placeholder="Search products or active ingredients"
          placeholderTextColor="#71816f"
          value={search}
          onChangeText={setSearch}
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
              <Text style={[
                styles.categoryText,
                category === item && styles.activeCategoryText,
              ]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {selected ? (
          <View style={styles.detailCard}>
            <Text style={styles.productName}>{selected.name}</Text>
            <Text style={styles.field}>Category</Text>
            <Text style={styles.value}>{selected.category}</Text>
            <Text style={styles.field}>Active ingredient</Text>
            <Text style={styles.value}>{selected.active}</Text>
            <Text style={styles.field}>Registration reference</Text>
            <Text style={styles.value}>{selected.registration}</Text>
            <Text style={styles.field}>Uses</Text>
            <Text style={styles.value}>{selected.uses}</Text>

            <Text style={styles.warning}>
              Always confirm current registration and follow the
              product's approved label. Never estimate application doses.
            </Text>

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
              onPress={() => setSelected(product)}
            >
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productCategory}>
                {product.category}
              </Text>
              <Text style={styles.productDescription}>
                {product.uses}
              </Text>
              <Text style={styles.openText}>VIEW PRODUCT DETAILS →</Text>
            </TouchableOpacity>
          ))
        )}

        {!selected && filteredProducts.length === 0 && (
          <Text style={styles.empty}>
            No matching products found.
          </Text>
        )}

        <Text style={styles.warning}>
          IMPORTANT: This is an educational guide, not a spraying
          prescription. Product registration and approved uses can change.
          Check the latest Malawi registration and the actual product label
          before purchase or use.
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
    paddingBottom: 35,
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
    fontSize: 25,
    fontWeight: '900',
    textAlign: 'center',
  },
  subtitle: {
    color: '#d5e8d8',
    textAlign: 'center',
    marginVertical: 12,
  },
  search: {
    backgroundColor: '#f2f8ed',
    color: '#153b22',
    padding: 14,
    borderRadius: 12,
    marginVertical: 12,
  },
  categories: {
    marginBottom: 15,
  },
  categoryButton: {
    backgroundColor: '#1b4930',
    padding: 12,
    borderRadius: 20,
    marginRight: 8,
  },
  activeCategory: {
    backgroundColor: '#9bdc62',
  },
  categoryText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  activeCategoryText: {
    color: '#12331e',
  },
  productCard: {
    backgroundColor: 'rgba(23, 76, 45, 0.95)',
    padding: 17,
    borderRadius: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(200, 245, 155, 0.35)',
  },
  productName: {
    color: '#c8f59b',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 7,
  },
  productCategory: {
    color: '#9bdc62',
    fontWeight: 'bold',
    marginBottom: 7,
  },
  productDescription: {
    color: '#ffffff',
    fontSize: 13,
    lineHeight: 20,
  },
  openText: {
    color: '#9bdc62',
    fontWeight: 'bold',
    marginTop: 12,
    fontSize: 12,
  },
  detailCard: {
    backgroundColor: '#174c2d',
    padding: 18,
    borderRadius: 15,
  },
  field: {
    color: '#9bdc62',
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 5,
  },
  value: {
    color: '#ffffff',
    lineHeight: 21,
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
  closeButton: {
    backgroundColor: '#9bdc62',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  closeText: {
    color: '#12331e',
    fontWeight: 'bold',
  },
  empty: {
    color: '#ffffff',
    textAlign: 'center',
    marginTop: 25,
  },
  footer: {
    color: '#ffffff',
    textAlign: 'center',
    marginTop: 22,
    opacity: 0.6,
  },
});
