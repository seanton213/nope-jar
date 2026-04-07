import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTasksContext as useTasks } from '../hooks/TasksContext';
import { CATEGORY_CONFIG, TaskCategory } from '../types';

const CATEGORIES = Object.keys(CATEGORY_CONFIG) as TaskCategory[];

const PLACEHOLDER_TITLES = [
  'Reply to that email from last month',
  'Schedule dentist appointment',
  'Call mom back',
  'Clean the thing in the kitchen',
  'Start that side project',
  'Return that item I bought',
  'Organize the junk drawer',
  'Fix that thing I broke',
];

interface Props {
  onDone: () => void;
}

export function AddTaskScreen({ onDone }: Props) {
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [category, setCategory] = useState<TaskCategory>('other');
  const [placeholder] = useState(
    () => PLACEHOLDER_TITLES[Math.floor(Math.random() * PLACEHOLDER_TITLES.length)]
  );
  const { addTask } = useTasks();
  const insets = useSafeAreaInsets();

  async function handleAdd() {
    if (!title.trim()) return;
    await addTask(title.trim(), category, note.trim() || undefined);
    onDone();
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onDone}>
            <Text style={styles.cancelBtn}>Cancel</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Add to Jar</Text>
          <TouchableOpacity
            onPress={handleAdd}
            style={[styles.saveBtn, !title.trim() && styles.saveBtnDisabled]}
            disabled={!title.trim()}
          >
            <Text style={styles.saveBtnText}>Add</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.flex}
          contentContainerStyle={[styles.body, { paddingBottom: insets.bottom + 32 }]}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.label}>What are you avoiding?</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder={placeholder}
            placeholderTextColor="#9CA3AF"
            autoFocus
            returnKeyType="next"
            maxLength={100}
          />

          <Text style={styles.label}>Any notes? (optional)</Text>
          <TextInput
            style={[styles.input, styles.noteInput]}
            value={note}
            onChangeText={setNote}
            placeholder="Why you're avoiding it, for example"
            placeholderTextColor="#9CA3AF"
            multiline
            maxLength={200}
          />

          <Text style={styles.label}>Category</Text>
          <View style={styles.categoryGrid}>
            {CATEGORIES.map((cat) => {
              const cfg = CATEGORY_CONFIG[cat];
              const selected = category === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.categoryBtn,
                    selected && { backgroundColor: cfg.color, borderColor: cfg.color },
                  ]}
                  onPress={() => setCategory(cat)}
                >
                  <Text style={styles.categoryEmoji}>{cfg.emoji}</Text>
                  <Text
                    style={[styles.categoryLabel, selected && styles.categoryLabelSelected]}
                  >
                    {cfg.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.nudge}>
            Admitting it is the first step.{'\n'}Actually doing it is the hard part.
          </Text>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: '#fff',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  cancelBtn: {
    fontSize: 16,
    color: '#6B7280',
  },
  saveBtn: {
    backgroundColor: '#6366F1',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 16,
  },
  saveBtnDisabled: {
    backgroundColor: '#C7D2FE',
  },
  saveBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  body: {
    padding: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
    marginTop: 4,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: '#111827',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  noteInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  categoryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
  },
  categoryEmoji: {
    fontSize: 16,
  },
  categoryLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  categoryLabelSelected: {
    color: '#fff',
  },
  nudge: {
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 13,
    fontStyle: 'italic',
    lineHeight: 20,
    marginTop: 8,
  },
});
