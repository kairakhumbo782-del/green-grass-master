
import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  PanResponder,
  StyleSheet,
  ActivityIndicator,
  ImageBackground,
  Image,
  Alert,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';

import PlantLibrary from './PlantLibrary';
import PlantScanner from './PlantScanner';
import DiseaseDetector from './DiseaseDetector';
import DiagnosisHistory from './DiagnosisHistory';
import PlantScannerHistory from './PlantScannerHistory';
import OfflineTools from './OfflineTools';

const backgrounds = {
  sunny: require('./assets/backgrounds/sunny.jpg'),
  rainy: require('./assets/backgrounds/rainy.jpg'),
  cloudy: require('./assets/backgrounds/cloudy.jpg'),
  morning: require('./assets/backgrounds/morning.jpg'),
  evening: require('./assets/backgrounds/evening.jpg'),
  night: require('./assets/backgrounds/night.jpg'),
 };

export default function App() {
  const [city, setCity] = useState('Lilongwe');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [height, setHeight] = useState('');
  const [records, setRecords] = useState([]);

  const [showPlantLibrary, setShowPlantLibrary] = useState(false);
  const [showPlantScanner, setShowPlantScanner] = useState(false);
  const [showDiseaseDetector, setShowDiseaseDetector] = useState(false);
  const [showDiagnosisHistory, setShowDiagnosisHistory] = useState(false);
  const [showPlantScannerHistory, setShowPlantScannerHistory] = useState(false);
  const [showOfflineTools, setShowOfflineTools] = useState(false);

    const screenOrder = [
    'home',
    'plantScanner',
    'diseaseDetector',
    'plantLibrary',
    'offlineTools',
    'diagnosisHistory',
    'plantScannerHistory',
  ];

  const currentScreen =
    showPlantScanner ? 'plantScanner' :
    showDiseaseDetector ? 'diseaseDetector' :
    showPlantLibrary ? 'plantLibrary' :
    showOfflineTools ? 'offlineTools' :
    showDiagnosisHistory ? 'diagnosisHistory' :
    showPlantScannerHistory ? 'plantScannerHistory' :
    'home';

  function navigateBySwipe(direction) {
    const currentIndex = screenOrder.indexOf(currentScreen);
    const nextIndex = currentIndex + direction;

    if (nextIndex < 0 || nextIndex >= screenOrder.length) {
      return;
    }

    const nextScreen = screenOrder[nextIndex];

    setShowPlantScanner(nextScreen === 'plantScanner');
    setShowDiseaseDetector(nextScreen === 'diseaseDetector');
    setShowPlantLibrary(nextScreen === 'plantLibrary');
    setShowOfflineTools(nextScreen === 'offlineTools');
    setShowDiagnosisHistory(nextScreen === 'diagnosisHistory');
    setShowPlantScannerHistory(nextScreen === 'plantScannerHistory');
  }

  const swipeResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gesture) =>
          Math.abs(gesture.dx) > 35 &&
          Math.abs(gesture.dx) > Math.abs(gesture.dy) * 1.4,

        onPanResponderRelease: (_, gesture) => {
          if (gesture.dx < -70) {
            navigateBySwipe(1);
          } else if (gesture.dx > 70) {
            navigateBySwipe(-1);
          }
        },
      }),
    [currentScreen]
  );

  const hour = new Date().getHours();

  let backgroundKey = 'cloudy';

  if (weather) {
    if (
      weather.rain > 0 ||
      [51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99].includes(weather.code)
    ) {
      backgroundKey = 'rainy';
      } else if (hour >= 19 || hour < 5) {
      backgroundKey = 'night';
      } else if (hour >= 17 && hour < 19) {
      backgroundKey = 'evening';
      } else if (hour >= 5 && hour < 9) {
      backgroundKey = 'morning';
    } else if ([0, 1].includes(weather.code)) {
      backgroundKey = 'sunny';
    }
    
    } else if (hour >= 19 || hour < 5) {
    backgroundKey = 'night';
    } else if (hour >= 17 && hour < 19) {
    backgroundKey = 'evening';
    } else if (hour >= 5 && hour < 9) {
    backgroundKey = 'morning';
  }

  async function getWeather() {
    if (!city.trim()) {
      Alert.alert('Missing city', 'Please enter a city name.');
      return;
    }

    setLoading(true);
    setWeather(null);

    try {
      const geo = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
      );

      const geoData = await geo.json();

      if (!geoData.results || geoData.results.length === 0) {
        Alert.alert('City not found', 'Please check the city name and try again.');
        return;
      }

      const place = geoData.results[0];

      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,precipitation,weather_code&daily=precipitation_probability_max&timezone=auto`
      );

      if (!response.ok) {
        throw new Error('Weather request failed');
      }

      const data = await response.json();

      setWeather({
        place: place.name,
        temperature: data.current.temperature_2m,
        rain: data.current.precipitation,
        code: data.current.weather_code,
        rainChance: data.daily.precipitation_probability_max[0],
      });
    } catch (error) {
      Alert.alert(
        'Weather unavailable',
        'Could not load weather. Check your internet connection and try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  function saveGrowth() {
    if (!height.trim() || isNaN(Number(height)) || Number(height) <= 0) {
      Alert.alert('Invalid height', 'Please enter a valid grass height.');
      return;
    }

    setRecords([
      {
        id: Date.now(),
        height: height.trim(),
        date: new Date().toLocaleDateString(),
      },
      ...records,
    ]);

    setHeight('');
  }

  function getAdvice() {
    if (!weather) {
      return 'Check your local weather to receive lawn care advice.';
    }

    if (weather.rain > 0 || weather.rainChance >= 60) {
      return 'Rain is expected. Reduce watering and check that your lawn drains properly.';
    }

    if (weather.temperature >= 30) {
      return 'It is hot. Check soil moisture and water early in the morning if needed.';
    }

    return 'Conditions look suitable for routine lawn checks. Monitor soil moisture before watering.';
  }

  const mood = weather?.rain > 0 ? '🌧️' : '☀️';

  // Feature screens
  if (showPlantScanner) {
    return <PlantScanner onBack={() => setShowPlantScanner(false)} />;
  }

  if (showDiseaseDetector) {
    return <DiseaseDetector onBack={() => setShowDiseaseDetector(false)} />;
  }

  if (showDiagnosisHistory) {
    return <DiagnosisHistory onBack={() => setShowDiagnosisHistory(false)} />;
  }

  if (showPlantScannerHistory) {
    return <PlantScannerHistory onBack={() => setShowPlantScannerHistory(false)} />;
  }

  if (showPlantLibrary) {
    return <PlantLibrary onBack={() => setShowPlantLibrary(false)} />;
  }
  if (showOfflineTools) {
  return (
    <OfflineTools
      onBack={() => setShowOfflineTools(false)}
    />
  );
  }

  // Main home scree
    return (
  <View style={{ flex: 1 }} {...swipeResponder.panHandlers}>
    <ImageBackground
      source={backgrounds[backgroundKey]}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <StatusBar style="light" />

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.headerRow}>
  <TouchableOpacity
    style={styles.headerSide}
    onPress={() => setShowPlantScanner(true)}
  >
    <Image
      source={require('./assets/plant_scanner_icon.png')}
      style={styles.sideIcon}
    />
    <Text style={styles.headerLabel}>Plant Scanner</Text>
  </TouchableOpacity>

  <View style={styles.headerCenter}>
    <Image
      source={require('./assets/plant-master-logo.png')}
      style={styles.logo}
    />
    <Text style={styles.title}>PLANT MASTER</Text>
    <Text style={styles.subtitle}>GROW HEALTHY. GROW SMART.</Text>
  </View>

  <TouchableOpacity
    style={styles.headerSide}
    onPress={() => setShowDiseaseDetector(true)}
  >
    <Image
      source={require('./assets/disease_detector_icon.png')}
      style={styles.sideIcon}
    />
    <Text style={styles.headerLabel}>Disease Detector</Text>
  </TouchableOpacity>
</View>
          <Text style={styles.tagline}>
            Your intelligent plant and lawn care companion
          </Text>

          <View style={styles.heroCard}>
            <Text style={styles.heroTitle}>Welcome to Plant Master</Text>
            <Text style={styles.heroText}>
              Discover plants, identify plant problems and take better care of
              your green spaces.
            </Text>
          </View>

          <View style={styles.weatherCard}>
            <Text style={styles.cardTitle}>LOCAL WEATHER</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your city"
              placeholderTextColor="#71816f"
              value={city}
              onChangeText={setCity}
            />

            <TouchableOpacity
              style={styles.button}
              onPress={getWeather}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#12331e" />
              ) : (
                <Text style={styles.buttonText}>CHECK WEATHER</Text>
              )}
            </TouchableOpacity>

            {weather && (
              <View style={styles.weatherInfo}>
                <Text style={styles.bigEmoji}>{mood}</Text>
                <Text style={styles.weatherPlace}>{weather.place}</Text>
                <Text style={styles.temperature}>
                  {Math.round(weather.temperature)}°C
                </Text>
                <Text style={styles.detail}>
                  Rainfall: {weather.rain} mm
                </Text>
                <Text style={styles.detail}>
                  Chance of rain: {weather.rainChance}%
                </Text>
              </View>
            )}
          </View>

          <View style={styles.adviceCard}>
            <Text style={styles.cardTitle}>SMART CARE ADVICE</Text>
            <Text style={styles.advice}>{getAdvice()}</Text>
          </View>

          <View style={styles.growthCard}>
            <Text style={styles.cardTitle}>GRASS GROWTH TRACKER</Text>
            <Text style={styles.detail}>
              Record your grass height and monitor its growth.
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter grass height in cm"
              placeholderTextColor="#71816f"
              keyboardType="decimal-pad"
              value={height}
              onChangeText={setHeight}
            />

            <TouchableOpacity style={styles.button} onPress={saveGrowth}>
              <Text style={styles.buttonText}>SAVE GRASS HEIGHT</Text>
            </TouchableOpacity>

            {records.length > 0 && (
              <View style={styles.recordsContainer}>
                <Text style={styles.cardTitle}>GROWTH RECORDS</Text>

                {records.map((item) => (
                  <View style={styles.record} key={item.id}>
                    <Text style={styles.recordText}>
                      Height: {item.height} cm
                    </Text>
                    <Text style={styles.recordDate}>{item.date}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>

          <Text style={styles.sectionTitle}>PLANT MASTER TOOLS</Text>

          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => setShowPlantScanner(true)}
          >
            <Text style={styles.menuTitle}>🌿 Plant Scanner</Text>
            <Text style={styles.menuDescription}>
              Identify plants using a photograph.
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => setShowDiseaseDetector(true)}
          >
            <Text style={styles.menuTitle}>🩺 Disease Detector</Text>
            <Text style={styles.menuDescription}>
              Analyse plant photos for possible diseases and damage.
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => setShowPlantLibrary(true)}
          >
            <Text style={styles.menuTitle}>📚 Plant Library</Text>
            <Text style={styles.menuDescription}>
              Explore useful plant information.
            </Text>
          </TouchableOpacity>
              <TouchableOpacity
                style={styles.menuButton}
                onPress={() => setShowOfflineTools(true)}
          >
            <Text style={styles.menuTitle}>📱 Offline Tools</Text>
            <Text style={styles.menuDescription}>
             Access farming guides, planting calendars, calculators and pesticide information without internet.
            </Text>
         </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => setShowDiagnosisHistory(true)}
          >
            <Text style={styles.menuTitle}>📋 Plant Diagnosis History</Text>
            <Text style={styles.menuDescription}>
              View your previous plant health diagnoses.
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => setShowPlantScannerHistory(true)}
          >
            <Text style={styles.menuTitle}>🗂️ Plant Scanner History</Text>
            <Text style={styles.menuDescription}>
              View your previous plant identification scans.
            </Text>
          </TouchableOpacity>

          <Text style={styles.footer}>
            Plant Master - Helping you grow better.
          </Text>
        </ScrollView>
              <Text style={styles.watermark}>@sagacious</Text>
      </View>
    </ImageBackground>
  </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },

  container: {
    flex: 1,
    backgroundColor: 'rgba(10, 35, 18, 0.48)',
  },

  content: {
    padding: 18,
    paddingBottom: 35,
  },

  headerRow: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginTop: 20,
  marginBottom: 10,
},

headerSide: {
  width: 75,
  alignItems: 'center',
  justifyContent: 'center',
},

sideIcon: {
  width: 52,
  height: 52,
  resizeMode: 'contain',
},

headerLabel: {
  color: '#ffffff',
  fontSize: 10,
  textAlign: 'center',
  marginTop: 5,
},

headerCenter: {
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
},

logo: {
  width: 65,
  height: 65,
  resizeMode: 'contain',
},

  title: {
    color: '#ffffff',
    fontSize: 27,
    fontWeight: '900',
    letterSpacing: 2,
    textAlign: 'center',
  },

  subtitle: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 2,
    marginTop: 5,
  },

  tagline: {
    color: '#c2d8c7',
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 22,
    fontSize: 13,
  },

  heroCard: {
    backgroundColor: 'rgba(20, 65, 35, 0.88)',
    padding: 20,
    borderRadius: 20,
    marginBottom: 18,
  },

  heroTitle: {
    color: '#c8f59b',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  heroText: {
    color: '#ffffff',
    fontSize: 15,
    lineHeight: 23,
  },

  weatherCard: {
    backgroundColor: 'rgba(76, 175, 80, 0.5)',
    padding: 18,
    borderRadius: 20,
    marginBottom: 18,
  },

  growthCard: {
    backgroundColor: 'rgba(102, 187, 106, 0.4)',
    padding: 18,
    borderRadius: 20,
    marginTop: 18,
    marginBottom: 18,
  },

  adviceCard: {
    backgroundColor: 'rgba(23, 76, 45, 0.88)',
    padding: 20,
    borderRadius: 20,
  },

  cardTitle: {
    color: '#c8f59b',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 14,
  },

  input: {
    backgroundColor: '#f2f8ed',
    color: '#153b22',
    padding: 14,
    borderRadius: 12,
    marginVertical: 10,
    fontSize: 16,
  },

  button: {
    backgroundColor: '#9bdc62',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 7,
  },

  buttonText: {
    color: '#12331e',
    fontWeight: '900',
    letterSpacing: 1,
  },

  weatherInfo: {
    alignItems: 'center',
    marginTop: 15,
  },

  bigEmoji: {
    fontSize: 45,
    marginBottom: 5,
  },

  weatherPlace: {
    color: '#ffffff',
    fontSize: 19,
    fontWeight: 'bold',
  },

  temperature: {
    color: '#ffffff',
    fontSize: 36,
    fontWeight: 'bold',
    marginVertical: 5,
  },

  detail: {
    color: '#ffffff',
    fontSize: 14,
    marginVertical: 3,
  },

  advice: {
    color: '#ffffff',
    fontSize: 15,
    lineHeight: 23,
  },

  recordsContainer: {
    marginTop: 15,
  },

  record: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },

  recordText: {
    color: '#153b22',
    fontWeight: 'bold',
  },

  recordDate: {
    color: '#526653',
    fontSize: 12,
    marginTop: 4,
  },

  sectionTitle: {
    color: '#ffffff',
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 12,
    textAlign: 'center',
    letterSpacing: 1,
  },

  menuButton: {
    backgroundColor: 'rgba(23, 76, 45, 0.92)',
    padding: 17,
    borderRadius: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(200, 245, 155, 0.35)',
  },

  menuTitle: {
    color: '#c8f59b',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  menuDescription: {
    color: '#ffffff',
    fontSize: 13,
    lineHeight: 19,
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

  footer: {
    color: '#ffffff',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 10,
    fontSize: 12,
  },
});
