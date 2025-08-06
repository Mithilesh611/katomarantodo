import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  SafeAreaView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import { useTodoStore } from '../src/store/todoStore';

export default function TaskModal() {
  const { taskId } = useLocalSearchParams();
  const { addTask, updateTask, tasks } = useTodoStore();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDateTime, setDueDateTime] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (taskId) {
      const task = tasks.find(t => t.id === taskId);
      if (task) {
        setTitle(task.title);
        setDescription(task.description || '');
        setDueDateTime(task.dueDateTime ? new Date(task.dueDateTime) : null);
        setIsEditing(true);
      }
    }
  }, [taskId, tasks]);

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a task title');
      return;
    }

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      dueDateTime: dueDateTime?.toISOString(),
    };

    if (isEditing) {
      updateTask(taskId, taskData);
    } else {
      addTask(taskData);
    }

    router.back();
  };

  const handleCancel = () => {
    router.back();
  };

  const formatDateTime = (date) => {
    if (!date) return 'Set due date & time';
    return date.toLocaleString();
  };

  const handleDatePress = () => {
    if (Platform.OS === 'ios') {
      // For iOS, we'll use a simple alert with date input
      Alert.prompt(
        'Set Due Date',
        'Enter date and time (YYYY-MM-DD HH:MM)',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Set',
            onPress: (text) => {
              if (text) {
                try {
                  const newDate = new Date(text);
                  if (!isNaN(newDate.getTime())) {
                    setDueDateTime(newDate);
                  } else {
                    Alert.alert('Invalid Date', 'Please enter a valid date and time');
                  }
                } catch (error) {
                  Alert.alert('Invalid Date', 'Please enter a valid date and time');
                }
              }
            }
          }
        ],
        'plain-text',
        dueDateTime ? dueDateTime.toISOString().slice(0, 16).replace('T', ' ') : ''
      );
    } else {
      // For Android, we'll use a simple date picker
      const now = new Date();
      const year = now.getFullYear();
      const month = now.getMonth();
      const day = now.getDate();
      const hour = now.getHours();
      const minute = now.getMinutes();
      
      Alert.alert(
        'Set Due Date',
        'Select date and time',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Today',
            onPress: () => {
              const today = new Date();
              today.setHours(hour, minute, 0, 0);
              setDueDateTime(today);
            }
          },
          {
            text: 'Tomorrow',
            onPress: () => {
              const tomorrow = new Date();
              tomorrow.setDate(tomorrow.getDate() + 1);
              tomorrow.setHours(hour, minute, 0, 0);
              setDueDateTime(tomorrow);
            }
          },
          {
            text: 'Next Week',
            onPress: () => {
              const nextWeek = new Date();
              nextWeek.setDate(nextWeek.getDate() + 7);
              nextWeek.setHours(hour, minute, 0, 0);
              setDueDateTime(nextWeek);
            }
          }
        ]
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleCancel} style={styles.cancelButton}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {isEditing ? 'Edit Task' : 'New Task'}
        </Text>
        <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Title Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Title *</Text>
          <TextInput
            style={styles.titleInput}
            value={title}
            onChangeText={setTitle}
            placeholder="Enter task title"
            placeholderTextColor="#8E8E93"
            multiline
          />
        </View>

        {/* Description Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={styles.descriptionInput}
            value={description}
            onChangeText={setDescription}
            placeholder="Enter task description (optional)"
            placeholderTextColor="#8E8E93"
            multiline
            numberOfLines={4}
          />
        </View>

        {/* Due Date & Time */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Due Date & Time</Text>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={handleDatePress}
          >
            <Ionicons name="time-outline" size={20} color="#8E8E93" />
            <Text style={styles.dateButtonText}>
              {formatDateTime(dueDateTime)}
            </Text>
            <Ionicons name="chevron-forward" size={20} color="#8E8E93" />
          </TouchableOpacity>
          {dueDateTime && (
            <TouchableOpacity
              style={styles.clearDateButton}
              onPress={() => setDueDateTime(null)}
            >
              <Text style={styles.clearDateText}>Clear due date</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  cancelButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  cancelText: {
    fontSize: 16,
    color: '#8E8E93',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  saveButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  saveText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  inputContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  titleInput: {
    fontSize: 18,
    color: '#1a1a1a',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    minHeight: 50,
  },
  descriptionInput: {
    fontSize: 16,
    color: '#1a1a1a',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    minHeight: 100,
    textAlignVertical: 'top',
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  dateButtonText: {
    flex: 1,
    fontSize: 16,
    color: '#1a1a1a',
    marginLeft: 12,
  },
  clearDateButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  clearDateText: {
    fontSize: 14,
    color: '#FF3B30',
  },
}); 