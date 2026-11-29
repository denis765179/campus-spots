import { Category } from "@/data/spots";
import { StyleSheet, Text, View } from "react-native";

interface Props {
  category: Category;
}

const CATEGORY_COLORS: Record<Category, string> = {
  sight: "#E76F51",
  food: "#F4A261",
  park: "#2A9D8F",
  museum: "#7B6CF6",
  campus: "#3A86FF",
  shop: "#D6336C",
};

const FALLBACK_COLOR = "#999999";

export function CategoryBadge({ category }: Props) {
  const backgroundColor = CATEGORY_COLORS[category] ?? FALLBACK_COLOR;

  return (
    <View style={[styles.badge, { backgroundColor }]}>
      <Text style={styles.label}>{category}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    marginTop: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  label: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
});