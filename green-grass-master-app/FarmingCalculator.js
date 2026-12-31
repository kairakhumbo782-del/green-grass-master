
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

const calculators = [
  { id: 'seed', title: 'Seed Calculator', icon: '🌱' },
  { id: 'spacing', title: 'Plant Spacing Calculator', icon: '📏' },
  { id: 'fertilizer', title: 'Fertilizer Calculator', icon: '🌾' },
  { id: 'area', title: 'Land Area Converter', icon: '📐' },
];

export default function FarmingCalculator({ onBack }) {
  const [selected, setSelected] = useState('seed');

  const [fieldSize, setFieldSize] = useState('1');
  const [seedRate, setSeedRate] = useState('25');

  const [rowSpacing, setRowSpacing] = useState('0.75');
  const [plantSpacing, setPlantSpacing] = useState('0.25');

  const [fertilizerRate, setFertilizerRate] = useState('100');

  const [areaValue, setAreaValue] = useState('1');
  const [areaUnit, setAreaUnit] = useState('hectares');

  const number = value => {
    const parsed = Number(value);
    return value.trim() !== '' && Number.isFinite(parsed) && parsed > 0
      ? parsed
      : null;
  };

  const size = number(fieldSize);
  const rate = number(seedRate);
  const rows = number(rowSpacing);
  const plants = number(plantSpacing);
  const fertilizer = number(fertilizerRate);
  const area = number(areaValue);

  const seedResult = size && rate ? size * rate : null;
  const fertilizerResult = size && fertilizer ? size * fertilizer : null;

  const plantPopulation =
    rows && plants
      ? 10000 / (rows * plants)
      : null;

  const totalPlants =
    size && plantPopulation
      ? size * plantPopulation
      : null;

  const areaResults = area
    ? {
        hectares:
          areaUnit === 'hectares'
            ? area
            : areaUnit === 'acres'
            ? area * 0.404686
            : area / 10000,
        acres:
          areaUnit === 'acres'
            ? area
            : areaUnit === 'hectares'
            ? area * 2.47105
            : area / 4046.86,
        squareMetres:
          areaUnit === 'square metres'
            ? area
            : areaUnit === 'hectares'
            ? area * 10000
            : area * 4046.86,
      }
    : null;

  const renderInput = (label, value, setter, placeholder) => (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={setter}
        keyboardType="decimal-pad"
        placeholder={placeholder}
        placeholderTextColor="#9aab9d"
      />
    </View>
  );

  const renderResult = (label, value, unit) => (
    <View style={styles.resultCard}>
      <Text style={styles.resultLabel}>{label}</Text>
      <Text style={styles.resultValue}>
        {value === null ? 'Enter valid values' : `${value.toLocaleString('en-US', {
          maximumFractionDigits: 2,
        })} ${unit}`}
      </Text>
    </View>
  );

  const renderCalculator = () => {
    switch (selected) {
      case 'seed':
        return (
          <>
            <Text style={styles.sectionHeading}>Seed Requirement</Text>
            <Text style={styles.description}>
              Estimate the total seed needed for your field.
            </Text>
            {renderInput('Field size (hectares)', fieldSize, setFieldSize, 'e.g. 1')}
            {renderInput('Seed rate (kg per hectare)', seedRate, setSeedRate, 'e.g. 25')}
            {renderResult('Estimated seed required', seedResult, 'kg')}
            <Text style={styles.note}>
              Enter the recommended seed rate for your particular crop and variety.
              Actual requirements depend on seed size, germination and planting method.
            </Text>
          </>
        );

      case 'spacing':
        return (
          <>
            <Text style={styles.sectionHeading}>Plant Population</Text>
            <Text style={styles.description}>
              Estimate how many planting positions fit into your field.
            </Text>
            {renderInput('Field size (hectares)', fieldSize, setFieldSize, 'e.g. 1')}
            {renderInput('Row spacing (metres)', rowSpacing, setRowSpacing, 'e.g. 0.75')}
            {renderInput('Plant spacing (metres)', plantSpacing, setPlantSpacing, 'e.g. 0.25')}
            {renderResult('Estimated plants per hectare', plantPopulation, 'plants')}
            {renderResult('Estimated plants in your field', totalPlants, 'plants')}
            <Text style={styles.note}>
              This is a theoretical population based on uniform spacing.
              Actual plant stands may differ due to paths, borders, germination and field layout.
            </Text>
          </>
        );

      case 'fertilizer':
        return (
          <>
            <Text style={styles.sectionHeading}>Fertilizer Requirement</Text>
            <Text style={styles.description}>
              Calculate the total fertilizer quantity using a recommended application rate.
            </Text>
            {renderInput('Field size (hectares)', fieldSize, setFieldSize, 'e.g. 1')}
            {renderInput('Application rate (kg per hectare)', fertilizerRate, setFertilizerRate, 'e.g. 100')}
            {renderResult('Total fertilizer required', fertilizerResult, 'kg')}
            <Text style={styles.note}>
              Use a crop-specific recommendation based on soil conditions and local
              agricultural guidance. This calculator does not determine the correct rate.
            </Text>
          </>
        );

      case 'area':
        return (
          <>
            <Text style={styles.sectionHeading}>Land Area Converter</Text>
            <Text style={styles.description}>
              Convert land measurements between common units.
            </Text>
            {renderInput('Enter area', areaValue, setAreaValue, 'e.g. 1')}

            <Text style={styles.inputLabel}>Select input unit</Text>
            <View style={styles.unitOptions}>
              {['hectares', 'acres', 'square metres'].map(unit => (
                <TouchableOpacity
                  key={unit}
                  style={[
                    styles.unitButton,
                    areaUnit === unit && styles.unitButtonActive,
                  ]}
                  onPress={() => setAreaUnit(unit)}
                >
                  <Text
                    style={[
                      styles.unitText,
                      areaUnit === unit && styles.unitTextActive,
                    ]}
                  >
                    {unit}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {areaResults && (
              <>
                {renderResult('Hectares', areaResults.hectares, 'ha')}
                {renderResult('Acres', areaResults.acres, 'acres')}
                {renderResult('Square metres', areaResults.squareMetres, 'm²')}
              </>
            )}
          </>
        );

      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Farming Calculator</Text>
          <Text style={styles.subtitle}>Practical offline farm calculations</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.introCard}>
          <Text style={styles.introTitle}>Plan your farm better</Text>
          <Text style={styles.introText}>
            Calculate seed, plant population, fertilizer quantities and land area.
          </Text>
        </View>

        <Text style={styles.menuHeading}>Choose a calculator</Text>

        <View style={styles.calculatorMenu}>
          {calculators.map(calculator => (
            <TouchableOpacity
              key={calculator.id}
              style={[
                styles.menuButton,
                selected === calculator.id && styles.menuButtonActive,
              ]}
              onPress={() => setSelected(calculator.id)}
            >
              <Text style={styles.menuIcon}>{calculator.icon}</Text>
              <Text
                style={[
                  styles.menuText,
                  selected === calculator.id && styles.menuTextActive,
                ]}
              >
                {calculator.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.calculatorCard}>
          {renderCalculator()}
        </View>

        <Text style={styles.footer}>Plant Master • @sagacious</Text>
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
    padding: 14,
    backgroundColor: '#ffffff',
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
    marginBottom: 7,
  },
  introText: {
    color: '#e2eee3',
    fontSize: 13,
    lineHeight: 20,
  },
  menuHeading: {
    color: '#1b4930',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 10,
  },
  calculatorMenu: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  menuButton: {
    width: '48%',
    minHeight: 85,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#dce8dc',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    justifyContent: 'center',
  },
  menuButtonActive: {
    backgroundColor: '#e1eee2',
    borderColor: '#1b4930',
    borderWidth: 2,
  },
  menuIcon: {
    fontSize: 23,
    marginBottom: 6,
  },
  menuText: {
    color: '#405644',
    fontSize: 12,
    fontWeight: '600',
  },
  menuTextActive: {
    color: '#1b4930',
    fontWeight: 'bold',
  },
  calculatorCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e0e9df',
  },
  sectionHeading: {
    color: '#1b4930',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  description: {
    color: '#718071',
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 15,
  },
  inputGroup: {
    marginBottom: 14,
  },
  inputLabel: {
    color: '#405644',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
  },
  input: {
    height: 46,
    borderWidth: 1,
    borderColor: '#cbdacb',
    borderRadius: 9,
    paddingHorizontal: 12,
    color: '#1b4930',
    backgroundColor: '#fbfdfb',
    fontSize: 15,
  },
  resultCard: {
    backgroundColor: '#e7f1e7',
    borderRadius: 10,
    padding: 13,
    marginTop: 9,
  },
  resultLabel: {
    color: '#536a55',
    fontSize: 12,
  },
  resultValue: {
    color: '#1b4930',
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 5,
  },
  note: {
    color: '#718071',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 15,
  },
  unitOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
    marginTop: 5,
  },
  unitButton: {
    paddingVertical: 9,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#cbdacb',
    borderRadius: 8,
    marginRight: 6,
    marginBottom: 7,
  },
  unitButtonActive: {
    backgroundColor: '#1b4930',
    borderColor: '#1b4930',
  },
  unitText: {
    color: '#405644',
    fontSize: 11,
  },
  unitTextActive: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  footer: {
    textAlign: 'center',
    color: '#8a9a8a',
    fontSize: 11,
    marginTop: 22,
  },
});

