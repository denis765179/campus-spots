import { CATEGORY_EMOJI, getSpot, SPOTS } from "@/data/spots";
import { RelativePathString, Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Linking, Pressable, SafeAreaView, ScrollView, Share, StyleSheet, Text } from "react-native";

export default function SpotDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const spot = getSpot(id);

  if (!spot) {
    return (
      <SafeAreaView>
        <Text style={styles.missing}>This spot does not exist.</Text>
      </SafeAreaView>
    );
  }

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${spot.latitude},${spot.longitude}`;

  function openMap() {
    Linking.openURL(mapsUrl);
  }

  async function shareSpot() {
    if (!spot) return;
    await Share.share({
      message: `Let's meet at ${spot.name}! ${mapsUrl}`,
    });
  }

  function goToNextSpot() {
    const currentIndex = SPOTS.findIndex((s) => s.id === id);
    const nextSpot = SPOTS[(currentIndex + 1) % SPOTS.length];
    router.replace({
      pathname: "/spot/[id]" as RelativePathString,
      params: { id: nextSpot.id },
    });
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: spot.name }} />
      <SafeAreaView>
        <Text style={styles.emoji}>{CATEGORY_EMOJI[spot.category]}</Text>
        <Text style={styles.name}>{spot.name}</Text>
        <Text style={styles.category}>{spot.category}</Text>
        <Text style={styles.description}>{spot.description}</Text>
        <Pressable style={styles.button} onPress={openMap}>
          <Text style={styles.buttonText}>Open in Maps</Text>
        </Pressable>
        <Pressable style={styles.secondaryButton} onPress={shareSpot}>
          <Text style={styles.secondaryButtonText}>Share</Text>
        </Pressable>
        <Pressable style={styles.secondaryButton} onPress={goToNextSpot}>
          <Text style={styles.secondaryButtonText}>Next spot</Text>
        </Pressable>
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f6f6f4",
  },
  content: {
    padding: 24,
  },
  emoji: {
    fontSize: 64,
  },
  name: {
    marginTop: 8,
    fontSize: 26,
    fontWeight: "700",
  },
  category: {
    marginTop: 4,
    color: "#0a4a96",
    fontWeight: "600",
    textTransform: "uppercase",
  },
  description: {
    marginTop: 16,
    fontSize: 16,
    lineHeight: 24,
  },
  button: {
    marginTop: 24,
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    backgroundColor: "#0a4a96",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryButton: {
    marginTop: 12,
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#0a4a96",
  },
  secondaryButtonText: {
    color: "#0a4a96",
    fontSize: 16,
    fontWeight: "600",
  },
  missing: {
    padding: 24,
    fontSize: 16,
  },
});