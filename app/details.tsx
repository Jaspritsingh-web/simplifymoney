import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/themed-text';

export default function DetailsScreen() {
  const {
    title,
    price,
    change,
    prevClose,
    open,
    high,
    low,
  } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <ThemedText type="title">
        {title}
      </ThemedText>

      <View style={styles.card}>
        <Row label="Current Price" value={`$${price}`} />
        <Row label="Change" value={change} />
        <Row label="Previous Close" value={`$${prevClose}`} />
        <Row label="Today's Open" value={`$${open}`} />
        <Row label="Today's High" value={`$${high}`} />
        <Row label="Today's Low" value={`$${low}`} />
      </View>
    </View>
  );
}

function Row({
  label,
  value,
}: {
  label: string;
  value: string | string[];
}) {
  return (
    <View style={styles.row}>
      <ThemedText style={styles.label}>
        {label}
      </ThemedText>

      <ThemedText style={styles.value}>
        {value}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 70,
    paddingHorizontal: 20,
  },

  card: {
    marginTop: 30,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,

    elevation: 5,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 22,
  },

  label: {
    fontSize: 16,
    color: '#777',
  },

  value: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1d1c1c',
  },
});