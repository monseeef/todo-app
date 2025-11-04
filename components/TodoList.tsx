// components/TodoList.tsx

import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { Todo } from "../types";
import TodoItem from "./TodoItem";

type TodoListProps = {
  todos: Todo[];
  // 1. NEW: Define the prop types it now receives
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
};

// 2. NEW: Destructure the new props
export default function TodoList({ todos, onToggleTodo, onDeleteTodo }: TodoListProps) {
  return (
    <View style={styles.listContainer}>
      <FlatList
        data={todos}
        renderItem={({ item }) => (
          // 3. NEW: Pass the functions down to each TodoItem
          <TodoItem todo={item} onToggle={onToggleTodo} onDelete={onDeleteTodo} />
        )}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  listContainer: {
    backgroundColor: "#25273c",
    marginTop: 20,
    borderRadius: 8,
    // This makes the list scrollable without growing infinitely
    maxHeight: "60%",
    // This hides the items that overflow the rounded corners
    overflow: "hidden",
  },
});
