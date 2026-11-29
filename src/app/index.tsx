import { SpotCard } from "@/components/spot-card";
import { Category, SPOTS, Spot } from "@/data/spots";
import { ScrollView, StyleSheet, Text } from "react-native";

const CATEGORIES: Category[] = ["sight", "food", "park", "museum", "campus", "shop"];

const LABELS: Record<Category, [string, string]> = {
  sight: ["sight", "sights"],
  food: ["food", "foods"],
  park: ["park", "parks"],
  museum: ["museum", "museums"],
  campus: ["campus", "campuses"],
  shop: ["shop", "shops"],
};

function countByCategory(spots: Spot[]): Record<Category, number> {
  const counts: Record<Category, number> = {
    sight: 0,
    food: 0,
    park: 0,
    museum: 0,
    campus: 0,
    shop: 0,
  };
  for (const spot of spots) {
    counts[spot.category] += 1;
  }
  return counts;
}

function buildSummary(spots: Spot[]): string {
  const counts = countByCategory(spots);
  return CATEGORIES.filter((c) => counts[c] > 0)
    .map((c) => `${counts[c]} ${counts[c] === 1 ? LABELS[c][0] : LABELS[c][1]}`)
    .join(" · ");
}

export default function Index() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.subtitle}>{SPOTS.length} places worth visiting</Text>
      <Text style={styles.summary}>{buildSummary(SPOTS)}</Text>
      {SPOTS.map((spot) => (
        <SpotCard key={spot.id} spot={spot} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f6f6f4",
  },
  content: {
    padding: 16,
  },
  subtitle: {
    marginBottom: 16,
    color: "#666",
  },
  summary: {
    marginBottom: 16,
    fontSize: 16,
    fontWeight: "600",
  },
});