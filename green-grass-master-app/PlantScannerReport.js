import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const FormattedScannerText = ({ text, style }) => {
  const parts = String(text || '').split(/(\*\*.*?\*\*|\*[^*\n]+\*)/g);

  return (
    <Text style={style}>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <Text key={index} style={styles.boldText}>
              {part.slice(2, -2)}
            </Text>
          );
        }

        if (part.startsWith('*') && part.endsWith('*')) {
          return (
            <Text key={index} style={styles.italicText}>
              {part.slice(1, -1)}
            </Text>
          );
        }

        return <Text key={index}>{part}</Text>;
      })}
    </Text>
  );
};

const parseScannerReport = (report) => {
  const sections = [];
  let current = null;

  String(report || '').split('\n').forEach((line) => {
    const trimmed = line.trim();

    if (!trimmed || /^[-*+•]\s*$/.test(trimmed)) return;

    const heading = trimmed.match(/^#{1,6}\s+(.+)$/);

    if (heading) {
      if (current) sections.push(current);
      current = { title: heading[1].replace(/\*\*/g, ''), items: [] };
      return;
    }

    if (!current) {
      current = { title: 'Plant Information', items: [] };
    }

    current.items.push(trimmed.replace(/^[-*+•]\s+/, ''));
  });

  if (current) sections.push(current);

  return sections;
};

const getConfidence = (sections) => {
  const section = sections.find((item) =>
    /confidence/i.test(item.title)
  );

  const text = section ? section.items.join(' ') : '';
  const match = text.match(/(\d{1,3})\s*%/);

  if (match) {
    const percentage = Math.min(100, Number(match[1]));
    return {
      percentage,
      label: `${percentage}%`,
      color: '#8bd34e',
    };
  }

  if (/high/i.test(text)) {
    return { percentage: 85, label: 'High', color: '#8bd34e' };
  }

  if (/moderate|medium/i.test(text)) {
    return { percentage: 55, label: 'Moderate', color: '#e5bd55' };
  }

  if (/low/i.test(text)) {
    return { percentage: 25, label: 'Low', color: '#e58b55' };
  }

  return null;
};

export default function PlantScannerReport({ reportMarkdown }) {
  if (!reportMarkdown) return null;

  const sections = parseScannerReport(reportMarkdown);
  const confidence = getConfidence(sections);

  if (sections.length === 0) {
    return (
      <View style={styles.card}>
        <Text style={styles.body}>No plant report available.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.reportTitle}>🌿 Plant Identification Report</Text>

      {confidence && (
        <View style={styles.confidenceCard}>
          <Text style={styles.cardTitle}>Identification Confidence</Text>
          <Text style={styles.confidenceText}>{confidence.label}</Text>

          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${confidence.percentage}%`,
                  backgroundColor: confidence.color,
                },
              ]}
            />
          </View>
        </View>
      )}

      {sections.map((section, index) => {
        if (/confidence/i.test(section.title)) return null;

        return (
          <View key={index} style={styles.card}>
            <Text style={styles.cardTitle}>
              {section.title.replace(/\*\*/g, '')}
            </Text>

            {section.items.map((item, itemIndex) => (
              <View key={itemIndex} style={styles.item}>
                <Text style={styles.bullet}>•</Text>
                <View style={styles.itemContent}>
                  <FormattedScannerText
                    text={item}
                    style={styles.body}
                  />
                </View>
              </View>
            ))}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
    marginBottom: 15,
  },
  reportTitle: {
    color: '#ffffff',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#1b4930',
    padding: 16,
    borderRadius: 15,
    marginBottom: 13,
  },
  confidenceCard: {
    backgroundColor: '#1b4930',
    padding: 16,
    borderRadius: 15,
    marginBottom: 13,
  },
  cardTitle: {
    color: '#a8e6a1',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  confidenceText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  progressBackground: {
    height: 9,
    backgroundColor: '#345c43',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 10,
  },
  item: {
    flexDirection: 'row',
    marginBottom: 9,
  },
  bullet: {
    color: '#8bd34e',
    fontSize: 17,
    marginRight: 9,
  },
  itemContent: {
    flex: 1,
  },
  body: {
    color: '#ffffff',
    fontSize: 14,
    lineHeight: 22,
  },
  boldText: {
    fontWeight: '700',
    color: '#ffffff',
  },
  italicText: {
    fontStyle: 'italic',
  },
});
