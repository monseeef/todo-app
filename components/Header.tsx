// components/Header.tsx

import React from "react";
import { StyleSheet, Text, View } from "react-native";
// We'll use the 'Feather' icon set for the sun icon
import { Feather } from "@expo/vector-icons";

export default function Header() {
  return (
    <View style={styles.container}>
      {/* The main title */}
      <Text style={styles.title}>TODO</Text>

      {/* The Sun Icon */}
      <Feather name="sun" size={24} color="white" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // This arranges the 'TODO' text and the icon in a row
    flexDirection: "row",
    // This pushes them to opposite ends of the screen
    justifyContent: "space-between",
    // This vertically aligns them in the middle
    alignItems: "center",
    // Add some space from the top
    paddingTop: 40,
  },
  title: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
    // This adds space between the letters, like in the design
    letterSpacing: 8,
  },
});
