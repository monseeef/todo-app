// app/(tabs)/index.tsx

import { useState } from "react";
import { ImageBackground, SafeAreaView, StyleSheet, View } from "react-native";
import "react-native-get-random-values";
import { v4 as uuidv4 } from "uuid";

import Header from "../../components/Header";
import TodoInput from "../../components/TodoInput";
import TodoList from "../../components/TodoList";
import { Todo } from "../../types";

const darkImage = require("../../assets/images/bg-dark.png");

// We'll start with an empty list now instead of dummy data
// const DUMMY_TODOS: Todo[] = [ ... ];

export default function HomeScreen() {
  // 3. Start with an empty array of todos
  const [todos, setTodos] = useState<Todo[]>([]);

  // 4. Create the function to add a new todo
  const addTodoHandler = (text: string) => {
    // Create a new todo object
    const newTodo: Todo = {
      id: uuidv4(), // Generate a unique ID
      text: text,
      completed: false,
    };

    // Add it to the top of the list
    setTodos((prevTodos) => [newTodo, ...prevTodos]);
  };
  // 1. NEW: Create function to toggle a todo's 'completed' status
  const toggleTodoHandler = (id: string) => {
    setTodos((prevTodos) => prevTodos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
  };

  // 2. NEW: Create function to delete a todo
  const deleteTodoHandler = (id: string) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  return (
    <ImageBackground source={darkImage} style={styles.backgroundImage}>
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <Header />

          <View style={styles.inputContainer}>
            {/* 5. Pass the new function as a prop */}
            <TodoInput onAddTodo={addTodoHandler} />
          </View>

          {/* 3. NEW: Pass the new functions to the TodoList */}
          <TodoList todos={todos} onToggleTodo={toggleTodoHandler} onDeleteTodo={deleteTodoHandler} />
          <TodoList todos={todos} />
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
  },
  inputContainer: {
    marginTop: 20,
  },
});
