import React, { useCallback } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TaskItem } from '../components/TaskItem';
import { useTasksContext as useTasks } from '../hooks/TasksContext';

interface Props {
  onAddPress: () => void;
}

export function JarScreen({ onAddPress }: Props) {
  const { nopingTasks, loading, completeTask, deleteTask } = useTasks();
  const insets = useSafeAreaInsets();

  const handleDelete = useCallback(
    (id: string) => {
      Alert.alert(
        'Nope forever?',
        'This task will vanish as if it never existed. Which honestly sounds great.',
        [
          { text: 'Actually no', style: 'cancel' },
          {
            text: 'Delete it',
            style: 'destructive',
            onPress: () => deleteTask(id),
          },
        ]
      );
    },
    [deleteTask]
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#6366F1" />
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>The Nope Jar</Text>
          <Text style={styles.subtitle}>
            {nopingTasks.length === 0
              ? 'Jar is empty. Suspicious.'
              : `${nopingTasks.length} thing${nopingTasks.length === 1 ? '' : 's'} you're avoiding`}
          </Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={onAddPress}>
          <Text style={styles.addBtnText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      {nopingTasks.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🫙</Text>
          <Text style={styles.emptyTitle}>Empty jar!</Text>
          <Text style={styles.emptyText}>
            Either you're incredibly productive{'\n'}or you haven't been honest yet.
          </Text>
          <TouchableOpacity style={styles.emptyBtn} onPress={onAddPress}>
            <Text style={styles.emptyBtnText}>Add something you're avoiding</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={nopingTasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onComplete={completeTask}
              onDelete={handleDelete}
            />
          )}
          contentContainerStyle={[
            styles.list,
            { paddingBottom: insets.bottom + 16 },
          ]}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  addBtn: {
    backgroundColor: '#6366F1',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  addBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  list: {
    padding: 16,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 15,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  emptyBtn: {
    backgroundColor: '#6366F1',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
  },
  emptyBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});
