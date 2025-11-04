// components/TodoItem.tsx

import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Todo } from "../types";
// Import icons
import { Feather } from "@expo/vector-icons";

// 1. NEW: Define the prop types
type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  // 2. NEW: Dynamically change styles based on completion
  const textStyle = [
    styles.text,
    todo.completed && styles.completedText, // Add strikethrough if completed
  ];

  return (
    <View style={styles.container}>
      {/* 3. NEW: Make the circle tappable */}
      <Pressable onPress={() => onToggle(todo.id)} style={styles.circlePressable}>
        {/* 4. NEW: Show a checkmark if completed */}
        <View style={[styles.circle, todo.completed && styles.completedCircle]}>
          {todo.completed && <Feather name="check" size={14} color="white" />}
        </View>
      </Pressable>
      {/* 5. NEW: Make the text also tappable to toggle */}
      <Pressable onPress={() => onToggle(todo.id)} style={styles.textContainer}>
        <Text style={textStyle}>{todo.text}</Text>
      </Pressable>
      {/* 6. NEW: Add the delete button */}
      <Pressable onPress={() => onDelete(todo.id)}>
        <Feather name="x" size={20} color="#55576e" />
      </Pressable>{" "}
      {/* <-- THIS WAS THE LINE WITH THE TYPO */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#25273c",
    paddingHorizontal: 16,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#393a4c",
  },
  // 7. NEW: Added styles for toggling and deleting
  circlePressable: {
    padding: 6, // Makes the tap area larger
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#55576e",
    justifyContent: "center",
    alignItems: "center",
  },
  completedCircle: {
    // A linear gradient is harder, so we'll use a solid color for now
    backgroundColor: "#8a5cf6", // A purple color
    borderColor: "#8a5cf6",
  },
  textContainer: {
    flex: 1, // Takes up the middle space
    marginLeft: 12,
  },
  text: {
    color: "white",
    fontSize: 16,
  },
  completedText: {
    color: "#55576e",
    textDecorationLine: "line-through",
  },
});
