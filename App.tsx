import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  StatusBar,
  SafeAreaView,
  Platform,
} from 'react-native';
import { Task } from './types/task';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';


export default function App() {
  // State to hold all tasks
  const [tasks, setTasks] = useState<Task[]>([]);


  const handleAddTask = (description: string): void => {
    const newTask: Task = {
      id: Date.now().toString(), // Simple unique ID using timestamp
      description: description,
      completed: false,
      createdAt: new Date(),
    };

    // Add new task to the beginning of the array for better UX
    setTasks(prevTasks => [newTask, ...prevTasks]);
  };


  const handleToggleTask = (taskId: string): void => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };


  const handleDeleteTask = (taskId: string): void => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📋 Task Management</Text>
        <Text style={styles.headerSubtitle}>Organize Your Day Efficiently</Text>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {/* Task Input Section */}
        <View style={styles.inputSection}>
          <TaskForm onAddTask={handleAddTask} />
        </View>

        {/* Task List Section */}
        <View style={styles.listSection}>
          <TaskList
            tasks={tasks}
            onToggle={handleToggleTask}
            onDelete={handleDeleteTask}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  inputSection: {
    paddingVertical: 20,
  },
  listSection: {
    flex: 1,
  },
});