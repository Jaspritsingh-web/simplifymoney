import React, { useEffect, useState } from 'react';
import { StyleSheet, View, ScrollView, Pressable } from 'react-native';
import { router } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const [pricingData, setPricingData] = useState([
    {
      title: 'Gold',
      price: 1200,
      change: '+2.5%',
      prevClose: 1180,
      open: 1190,
      high: 1215,
      low: 1175,
    },
    {
      title: 'Silver',
      price: 28,
      change: '+1.2%',
      prevClose: 27,
      open: 27.5,
      high: 29,
      low: 26.8,
    },
    {
      title: 'Platinum',
      price: 950,
      change: '-0.8%',
      prevClose: 960,
      open: 955,
      high: 970,
      low: 940,
    },
    {
      title: 'Palladium',
      price: 1100,
      change: '+3.1%',
      prevClose: 1070,
      open: 1085,
      high: 1120,
      low: 1065,
    },
  ]);

  // Live changing data
  useEffect(() => {
    const interval = setInterval(() => {
      setPricingData((prevData) =>
        prevData.map((item) => {
          const direction = Math.random() > 0.5 ? 1 : -1;

          const randomMove =
            Math.random() * (item.price * 0.005) * direction;

          const updatedPrice = Number(
            (item.price + randomMove).toFixed(2)
          );

          const percentage = (
            (randomMove / item.price) *
            100
          ).toFixed(2);

          const updatedHigh =
            updatedPrice > item.high
              ? updatedPrice
              : item.high;

          const updatedLow =
            updatedPrice < item.low
              ? updatedPrice
              : item.low;

          return {
            ...item,
            price: updatedPrice,
            change: `${
              Number(percentage) > 0 ? '+' : ''
            }${percentage}%`,
            high: Number(updatedHigh.toFixed(2)),
            low: Number(updatedLow.toFixed(2)),
          };
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <ThemedView style={styles.headerContainer}>
        <ThemedText type="title">Pricing</ThemedText>

        <ThemedText style={styles.subText}>
          The precious metals market
        </ThemedText>
      </ThemedView>

      {/* Cards */}
      <View style={styles.cardWrapper}>
        {pricingData.map((item, index) => (
          <Pressable
            key={index}
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: '/details',
                params: {
                  title: item.title,
                  price: item.price.toString(),
                  change: item.change,
                  prevClose: item.prevClose.toString(),
                  open: item.open.toString(),
                  high: item.high.toString(),
                  low: item.low.toString(),
                },
              })
            }
          >
            <ThemedText style={styles.cardTitle}>
              {item.title}
            </ThemedText>

            <ThemedText style={styles.price}>
              ${item.price}
            </ThemedText>

            <View
              style={[
                styles.badge,
                {
                  backgroundColor: item.change.includes('-')
                    ? '#ffe5e5'
                    : '#e7f9ee',
                },
              ]}
            >
              <ThemedText
                style={[
                  styles.changeText,
                  {
                    color: item.change.includes('-')
                      ? '#d11a2a'
                      : '#1b8f4d',
                  },
                ]}
              >
                {item.change}
              </ThemedText>
            </View>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 55,
    paddingHorizontal: 16,
    paddingBottom: 30,
  },

  headerContainer: {
    marginBottom: 24,
    padding: 18,
    borderRadius: 24,
  },

  subText: {
    marginTop: 6,
    fontSize: 14,
    color: '#777',
  },

  cardWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 20,
    marginBottom: 16,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,

    elevation: 5,
  },

  cardTitle: {
    fontSize: 15,
    color: '#1d1c1c',
    marginBottom: 10,
  },

  price: {
    fontSize: 24,
    color: '#1d1c1c',
    fontWeight: '700',
    marginBottom: 14,
  },

  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },

  changeText: {
    fontSize: 12,
    fontWeight: '600',
  },
});