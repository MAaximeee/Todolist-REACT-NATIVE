import { View, Text, Pressable, TextInput, ScrollView, StyleSheet } from 'react-native'
import React, { useState } from "react";

const Todolist = () => {
  const [tasks, setTasks] = useState([
    { id: '1', title: 'Tâche 1', isDone: false },
    { id: '2', title: 'Tâche 2', isDone: false },
    { id: '3', title: 'Tâche 3', isDone: false },
  ]);

  const [newTask, setNewTask] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  const toggleTask = (id) => {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, isDone: !task.isDone } : task
    ));
  };

  const addTask = () => {
    if (newTask.trim() === '') return;
    const newId = String(tasks.length + 1);
    setTasks([...tasks, { id: newId, title: newTask, isDone: false }]);
    setNewTask('');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditingText(task.title);
  };

  const saveEdit = () => {
    if (editingText.trim() === '') return;
    setTasks(tasks.map((task) =>
      task.id === editingId ? { ...task, title: editingText } : task
    ));
    setEditingId(null);
    setEditingText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  return (
    <View style={styles.container}>
      
      <View style={styles.addTaskSection}>
        <Text style={styles.boldText}>Ajouter une tâche</Text>
        <TextInput style={styles.input} placeholder="Entrez une nouvelle tâche" value={newTask} onChangeText={setNewTask} />
        <Pressable style={styles.addButton} onPress={addTask}>
          <Text style={styles.whiteText}>Ajouter</Text>
        </Pressable>
        
      </View>
      <ScrollView>
      <Text style={styles.title}>todolist</Text>

      <View style={styles.section}>
        <Text style={styles.boldText}>Taches non faites </Text>
        {tasks.filter((item) => !item.isDone).map((item) => (
          <View key={item.id} style={styles.taskRow}>
            {editingId === item.id ? (
              <>
                <TextInput style={styles.editInput} value={editingText} onChangeText={setEditingText} autoFocus/>
                <Pressable style={styles.saveButton} onPress={saveEdit}>
                  <Text style={styles.whiteText}>OK</Text>
                </Pressable>
                <Pressable style={styles.cancelButton} onPress={cancelEdit}>
                  <Text style={styles.whiteText}>X</Text>
                </Pressable>
              </>
            ) : (
              <>
                <Pressable style={styles.taskPressable} onPress={() => toggleTask(item.id)}>
                  <Text>{item.title}</Text>
                </Pressable>
                <Pressable style={styles.editButton} onPress={() => startEditing(item)}>
                  <Text style={styles.whiteText}>Modifier</Text>
                </Pressable>
                <Pressable style={styles.deleteButton} onPress={() => deleteTask(item.id)}>
                  <Text style={styles.whiteText}>Supprimer</Text>
                </Pressable>
              </>
            )}
          </View>
        ))}
      </View>

      <View>
        <Text style={styles.boldText}>Taches faites </Text>
        {tasks.filter((item) => item.isDone).map((item) => (
          <View key={item.id} style={styles.taskRow}>
            {editingId === item.id ? (
              <>
                <TextInput style={styles.editInput} value={editingText} onChangeText={setEditingText} autoFocus/>
                <Pressable style={styles.saveButton} onPress={saveEdit}>
                  <Text style={styles.whiteText}>OK</Text>
                </Pressable>
                <Pressable style={styles.cancelButton} onPress={cancelEdit}>
                  <Text style={styles.whiteText}>X</Text>
                </Pressable>
              </>
            ) : (
              <>
                <Pressable style={styles.taskPressable} onPress={() => toggleTask(item.id)}>
                  <Text style={styles.doneText}>{item.title}</Text>
                </Pressable>
                <Pressable style={styles.editButton} onPress={() => startEditing(item)}>
                  <Text style={styles.whiteText}>Modifier</Text>
                </Pressable>
                <Pressable style={styles.deleteButton} onPress={() => deleteTask(item.id)}>
                  <Text style={styles.whiteText}>Supprimer</Text>
                </Pressable>
              </>
            )}
          </View>
        ))}
      </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  addTaskSection: {
    marginBottom: 20,
  },
  boldText: {
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    marginVertical: 10,
  },
  addButton: {
    backgroundColor: '#4CAF50',
    padding: 10,
  },
  whiteText: {
    color: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  section: {
    marginBottom: 15,
  },
  taskRow: {
    flexDirection: 'row',
    padding: 5,
    alignItems: 'center',
  },
  taskPressable: {
    flex: 1,
  },
  deleteButton: {
    backgroundColor: '#f44336',
    padding: 5,
    marginLeft: 5,
  },
  editButton: {
    backgroundColor: '#2196F3',
    padding: 5,
    marginLeft: 5,
  },
  editInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#2196F3',
    padding: 5,
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    padding: 5,
    marginLeft: 5,
  },
  cancelButton: {
    backgroundColor: '#9e9e9e',
    padding: 5,
    marginLeft: 5,
  },
  doneText: {
    color: '#139c2a',
  },
});

export default Todolist