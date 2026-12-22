import { SpotCard } from "@/components/spot-card";
import { Category, CATEGORY_EMOJI, SPOTS } from "@/data/spots";
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Switch, Text, TextInput, View } from "react-native";

const CATEGORIES = Object.keys(CATEGORY_EMOJI) as Category[];

export default function Index() {
  const [search, setSearch] = useState("");
  const [favourites, setFavourites] = useState<string[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [onlyFavourites, setOnlyFavourites] = useState(false);
  const [ascending, setAscending] = useState(true);

  const query = search.trim().toLowerCase();
  const visibleSpots = SPOTS.filter(
    (spot) =>
      spot.name.toLowerCase().includes(query) &&
      (category === null || spot.category === category) &&
      (!onlyFavourites || favourites.includes(spot.id))
  );
  const sortedSpots = [...visibleSpots].sort((a, b) =>
    ascending ? a.name.localeCompare(b.name, "pl") : b.name.localeCompare(a.name, "pl")
  );

  function toggleFavourite(id: string) {
    setFavourites((current) =>
      current.includes(id) ? current.filter((f) => f !== id) : [...current, id]
    );
  }

  function toggleCategory(tapped: Category) {
    setCategory((current) => (current === tapped ? null : tapped));
  }

  function getEmptyMessage() {
    if (onlyFavourites && favourites.length === 0) return "No favourites yet.";
    if (onlyFavourites) return "No favourites match your filters.";
    if (query) return `No spots match “${search.trim()}”.`;
    return "No spots in this category.";
  }

  return (
    <View style={styles.screen}>
      <TextInput
        style={styles.search}
        placeholder="Search spots…"
        value={search}
        onChangeText={setSearch}
        autoCorrect={false}
        clearButtonMode="while-editing"
      />
      <View style={styles.chips}>
        {CATEGORIES.map((item) => (
          <Pressable
            key={item}
            style={[styles.chip, category === item && styles.chipActive]}
            onPress={() => toggleCategory(item)}
          >
            <Text style={[styles.chipText, category === item && styles.chipTextActive]}>
              {CATEGORY_EMOJI[item]} {item}
            </Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.switchRow}>
        <Text style={styles.switchLabel}>Only favourites</Text>
        <Switch value={onlyFavourites} onValueChange={setOnlyFavourites} />
      </View>
      <Pressable style={styles.sortButton} onPress={() => setAscending((current) => !current)}>
        <Text style={styles.chipText}>{ascending ? "Sort: A to Z" : "Sort: Z to A"}</Text>
      </Pressable>
      <Text style={styles.subtitle}>
        {visibleSpots.length} spots · {favourites.length} favourites
      </Text>
      <FlatList
        data={sortedSpots}
        keyExtractor={(spot) => spot.id}
        renderItem={({ item }) => (
          <SpotCard
            spot={item}
            isFavourite={favourites.includes(item.id)}
            onToggleFavourite={() => toggleFavourite(item.id)}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>{getEmptyMessage()}</Text>}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f6f6f4",
  },
  search: {
    margin: 16,
    marginBottom: 8,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "white",
    fontSize: 16,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: "white",
  },
  chipActive: {
    backgroundColor: "#222",
  },
  chipText: {
    color: "#222",
  },
  chipTextActive: {
    color: "white",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 16,
    marginBottom: 8,
  },
  switchLabel: {
    fontSize: 16,
  },
  sortButton: {
    alignSelf: "flex-start",
    marginHorizontal: 16,
    marginBottom: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: "white",
  },
  subtitle: {
    marginHorizontal: 16,
    marginBottom: 8,
    color: "#666",
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  empty: {
    marginTop: 32,
    textAlign: "center",
    color: "#666",
  },
});