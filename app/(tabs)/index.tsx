import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  FlatList, StyleSheet, Alert
} from 'react-native';

export default function App() {
  const [task, setTask] = useState('');
  const [time, setTime] = useState('');
  const [tasks, setTasks] = useState<any[]>([]);
  const [dark, setDark] = useState(true);

  const theme = dark ? styles.dark : styles.light;

  const addTask = () => {
    if (!task || !time) return;

    const newTask = {
      id: Date.now(),
      title: task,
      done: false,
    };

    setTasks([...tasks, newTask]);
    setTask('');
    setTime('');

    setTimeout(() => {
      if (!newTask.done) {
        Alert.alert('⏰ Reminder', newTask.title);
      }
    }, Number(time) * 1000);
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    ));
  };

  return (
    <View style={[styles.container, theme.bg]}>
      <View style={styles.header}>
        <Text style={[styles.title, theme.text]}>R-TaskMate</Text>
        <TouchableOpacity onPress={() => setDark(!dark)}>
          <Text style={theme.text}>{dark ? '☀️' : '🌙'}</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        placeholder="Task"
        placeholderTextColor="#888"
        value={task}
        onChangeText={setTask}
        style={[styles.input, theme.card, theme.text]}
      />

      <TextInput
        placeholder="Reminder time (sec)"
        placeholderTextColor="#888"
        keyboardType="numeric"
        value={time}
        onChangeText={setTime}
        style={[styles.input, theme.card, theme.text]}
      />

      <TouchableOpacity style={styles.btn} onPress={addTask}>
        <Text style={styles.btnText}>Add Task</Text>
      </TouchableOpacity>

      <FlatList
        data={tasks}
        keyExtractor={(i) => i.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.task, theme.card]}
            onPress={() => toggleTask(item.id)}
          >
            <Text style={[
              theme.text,
              item.done && styles.done
            ]}>
              {item.done ? '✔ ' : '○ '} {item.title}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between' },
  title: { fontSize: 24, fontWeight: 'bold' },
  input: { padding: 10, marginVertical: 6, borderRadius: 6 },
  btn: { backgroundColor: '#007AFF', padding: 12, marginVertical: 8 },
  btnText: { color: '#fff', textAlign: 'center' },
  task: { padding: 12, marginVertical: 4, borderRadius: 6 },
  done: { textDecorationLine: 'line-through', color: 'gray' },

  dark: {
    bg: { backgroundColor: '#121212' },
    text: { color: '#fff' },
    card: { backgroundColor: '#1E1E1E' },
  },
  light: {
    bg: { backgroundColor: '#F5F5F5' },
    text: { color: '#000' },
    card: { backgroundColor: '#fff' },
  },
});
