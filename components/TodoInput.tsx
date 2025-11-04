// components/TodoInput.tsx

import React from "react";
import { StyleSheet, TextInput, View } from "react-native";

export default function TodoInput() {
  return (
    <View style={styles.container}>
      {/* This is the little circle on the left */}
      <View style={styles.circle} />

      {/* This is the actual text input field */}
      <TextInput
        style={styles.input}
        placeholder="Create a new todo..."
        placeholderTextColor="#9a9a9a" // A light gray color for the placeholder
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // This makes the circle and input line up in a row
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#25273c", // The dark blue/purple background
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12, // Makes it a perfect circle
    borderWidth: 2,
    borderColor: "#55576e", // The gray border color
    marginRight: 12, // Space between circle and text
  },
  input: {
    // Make the input field take up the rest of the space
    flex: 1,
    color: "white", // The color of the text you type
    fontSize: 16,
  },
});
