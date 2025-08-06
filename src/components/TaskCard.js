import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTodoStore } from '../store/todoStore';
import { router } from 'expo-router';

export default function TaskCard({ task }) {
  const { toggleTaskStatus, deleteTask } = useTodoStore();
  const [isOverdue, setIsOverdue] = useState(false);

  React.useEffect(() => {
    if (task.dueDateTime) {
      const dueDate = new Date(task.dueDateTime);
      const now = new Date();
      setIsOverdue(dueDate < now && task.status === 'open');
    }
  }, [task.dueDateTime, task.status]);

  const handleEdit = () => {
    router.push({
      pathname: '/task-modal',
      params: { taskId: task.id },
    });
  };

  const handleDelete = () => {
    deleteTask(task.id);
  };

  const formatDueDate = (dateString) => {
    if (!dateString) return null;

    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return 'Overdue';
    } else if (diffDays === 0) {
      return 'Today';
    } else if (diffDays === 1) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString();
    }
  };

  const getStatusColor = () => {
    if (task.status === 'completed') return '#34C759';
    if (isOverdue) return '#FF3B30';
    return '#007AFF';
  };

  const getStatusIcon = () => {
    if (task.status === 'completed') return 'checkmark-circle';
    if (isOverdue) return 'time';
    return 'ellipse-outline';
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <TouchableOpacity
          style={styles.content}
          onPress={() => toggleTaskStatus(task.id)}
          activeOpacity={0.7}
        >
          <View style={styles.leftSection}>
            <TouchableOpacity
              style={[styles.statusButton, { borderColor: getStatusColor() }]}
              onPress={() => toggleTaskStatus(task.id)}
            >
              <Ionicons
                name={getStatusIcon()}
                size={20}
                color={getStatusColor()}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.middleSection}>
            <Text
              style={[
                styles.title,
                task.status === 'completed' && styles.completedTitle,
              ]}
              numberOfLines={2}
            >
              {task.title}
            </Text>
            {task.description && (
              <Text
                style={[
                  styles.description,
                  task.status === 'completed' && styles.completedDescription,
                ]}
                numberOfLines={2}
              >
                {task.description}
              </Text>
            )}
            {task.dueDateTime && (
              <View style={styles.dueDateContainer}>
                <Ionicons
                  name="time-outline"
                  size={14}
                  color={isOverdue ? '#FF3B30' : '#8E8E93'}
                />
                <Text
                  style={[
                    styles.dueDate,
                    isOverdue && styles.overdueText,
                  ]}
                >
                  {formatDueDate(task.dueDateTime)}
                </Text>
              </View>
            )}
          </View>

          <View style={styles.rightSection}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleEdit}
            >
              <Ionicons name="create-outline" size={20} color="#8E8E93" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleDelete}
            >
              <Ionicons name="trash-outline" size={20} color="#FF3B30" />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 4,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    flexDirection: 'row',
    padding: 16,
  },
  leftSection: {
    marginRight: 12,
    justifyContent: 'center',
  },
  statusButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  middleSection: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    color: '#8E8E93',
  },
  description: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
    lineHeight: 20,
  },
  completedDescription: {
    color: '#8E8E93',
  },
  dueDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dueDate: {
    fontSize: 12,
    color: '#8E8E93',
    marginLeft: 4,
  },
  overdueText: {
    color: '#FF3B30',
    fontWeight: '500',
  },
  rightSection: {
    marginLeft: 12,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  actionButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 4,
  },
}); 