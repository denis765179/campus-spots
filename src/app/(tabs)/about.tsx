import { StyleSheet, Text, View } from "react-native";

export default function About() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>About Campus Spots</Text>
      <Text style={styles.text}>
        A small guide to Kraków for students, built with React Native and Expo during the Mobile Application
        Development course.
      </Text>
      <Text style={styles.text}>Made by: your name here</Text>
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
});