import { StyleSheet, View, ScrollView } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Fonts } from '@/constants/theme';

const upcomingProjects = [
  {
    title: 'Equity Investment',
    description:
      'Modern equity investment solutions with live market analytics and strategic portfolio management.',
  },
  {
    title: 'International Investment Agency',
    description:
      'Global financial investment opportunities connecting international markets and investors.',
  },
  {
    title: 'AI Trading Solutions',
    description:
      'AI-powered trading systems for intelligent financial decision making and predictive analysis.',
  },
  {
    title: 'Wealth Management',
    description:
      'Comprehensive wealth management services designed for long-term financial growth.',
  },
];

export default function TabTwoScreen() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
          }}
        >
          Explore
        </ThemedText>
      </ThemedView>

      <ThemedText style={styles.subtitle}>
        Discover our upcoming financial
        services and investment platforms.
      </ThemedText>

      {/* Cards */}
      <View style={styles.cardWrapper}>
        {upcomingProjects.map((item, index) => (
          <View key={index} style={styles.card}>
            <ThemedText style={styles.cardTitle}>
              {item.title}
            </ThemedText>

            <ThemedText style={styles.cardDescription}>
              {item.description}
            </ThemedText>

            <View style={styles.badge}>
              <ThemedText style={styles.badgeText}>
                Upcoming
              </ThemedText>
            </View>
          </View>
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

  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
    padding:20,
    borderRadius: 22, 
  },

  subtitle: {
    fontSize: 14,
    color: '#777',
    lineHeight: 22,
    marginBottom: 28,
  },

  cardWrapper: {
    gap: 16,
  },

  card: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 22,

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
    fontSize: 18,
    fontWeight: '700',
    color: '#1d1c1c',
    marginBottom: 12,
  },

  cardDescription: {
    fontSize: 14,
    color: '#777',
    lineHeight: 22,
    marginBottom: 18,
  },

  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#e7f9ee',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1b8f4d',
  },
});