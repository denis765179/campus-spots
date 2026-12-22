import Constants from "expo-constants";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";

const GITHUB_URL = "https://github.com/denis765179/campus-spots";

export default function About() {
  const version = Constants.expoConfig?.version ?? "unknown";

  function openGitHub() {
    Linking.openURL(GITHUB_URL);
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>About Campus Spots</Text>
      <Text style={styles.text}>Campus spots is an app designed to help the user find interesting places in Kraków</Text>
      <Text style={styles.text}>Made by: Denis Andre Dryagin</Text>
      <Text style={styles.text}>Version: {version}</Text>
      <Pressable onPress={openGitHub}>
        <Text style={styles.link}>View on GitHub</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 24,
    backgroundColor: "#f6f6f4",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 12,
  },
  link: {
    fontSize: 16,
    color: "#0a4a96",
    fontWeight: "600",
    marginTop: 4,
  },
});