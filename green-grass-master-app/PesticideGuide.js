

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';


const products = [
  {
    name: 'Acclima 240 EC',
    category: 'Insecticides',
    manufacturer: 'AECI Limited',
    registration: 'MW/PCB/2021/1075',
    formulation: 'Emulsifiable concentrate (EC)',
    active: 'Acetamiprid 150 g/L + Indoxacarb 90 g/L',
    crops: 'Apples and tomatoes',
    pests: 'Codling moth larvae on apples; African bollworm larvae and aphids on tomatoes.',
    withholding: 'Apples: 14 days. Tomatoes: 3 days.',
    safety:
      'Danger. Flammable liquid and vapour. Harmful if swallowed or inhaled. Causes skin and serious eye irritation. May cause allergic skin reactions and dizziness. Toxic to aquatic life.',
    precautions:
      'Wear protective gloves, protective clothing, eye protection and face protection. Avoid breathing spray mist or vapour. Keep away from flames and heat. Prevent contamination of rivers, dams, food and drinking water.',
    labelNote:
      'Uses and application instructions must be checked against the complete product label. The label also contains resistance-management instructions.',
    source: 'Uploaded ACCLIMA 240 EC product label, 11 pages.',
  },
  {
    name: 'Barrier 450 SC',
    category: 'Fungicides',
    manufacturer: 'Plaaskem (Pty) Ltd',
    registration: 'MW/PCB/2016/0754',
    formulation: 'Suspension concentrate (SC)',
    active:
      'Maneb 325 g/L + Procymidone 125 g/L + Zinc oxide 4.7 g/L',
    crops: 'Potatoes and tomatoes',
    pests:
      'Early blight and late blight on potatoes; early blight, late blight and Septoria leaf spot on tomatoes.',
    withholding: 'Check the complete product label for the applicable withholding period.',
    safety:
      'Follow the label warnings. Avoid inhaling fumes or spray mist and prevent contamination of water sources.',
    precautions:
      'Wear the protective equipment specified on the label. Wash after handling, avoid spray drift and dispose of containers safely.',
    labelNote:
      'The label includes crop-specific application instructions and fungicide resistance-management guidance.',
    source: 'Uploaded Barrier 450 SC - Malawi product label.',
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

    <Text style={styles.productCategory}>
      {selected.category}
    </Text>

    <Text style={styles.field}>Manufacturer / Registration holder</Text>
    <Text style={styles.value}>{selected.manufacturer}</Text>

    <Text style={styles.field}>Malawi registration number on label</Text>
    <Text style={styles.value}>{selected.registration}</Text>

    <Text style={styles.field}>Formulation</Text>
    <Text style={styles.value}>{selected.formulation}</Text>

    <Text style={styles.field}>Active ingredients</Text>
    <Text style={styles.value}>{selected.active}</Text>

    <Text style={styles.field}>Crops listed on label</Text>
    <Text style={styles.value}>{selected.crops}</Text>

    <Text style={styles.field}>Pests or diseases listed on label</Text>
    <Text style={styles.value}>{selected.pests}</Text>

    <Text style={styles.field}>Withholding period</Text>
    <Text style={styles.value}>{selected.withholding}</Text>

    <Text style={styles.field}>Safety warnings</Text>
    <Text style={styles.value}>{selected.safety}</Text>

    <Text style={styles.field}>Precautions</Text>
    <Text style={styles.value}>{selected.precautions}</Text>

    <Text style={styles.field}>Additional information</Text>
    <Text style={styles.value}>{selected.labelNote}</Text>

    <Text style={styles.field}>Information source</Text>
    <Text style={styles.value}>{selected.source}</Text>

    <Text style={styles.warning}>
      Always read the complete, current approved product label
      before use. Registration numbers printed on these documents
      have not been independently confirmed as currently valid.
      Never use this guide as a substitute for the official label.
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
        {product.active}
      </Text>
      <Text style={styles.productDescription}>
        {product.pests}
      </Text>
      <Text style={styles.openText}>
        VIEW PRODUCT DETAILS →
      </Text>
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
