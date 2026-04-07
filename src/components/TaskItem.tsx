import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { CATEGORY_CONFIG, Task } from '../types';

interface Props {
  task: Task;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

function daysSince(timestamp: number) {
  return Math.floor((Date.now() - timestamp) / (1000 * 60 * 60 * 24));
}

function nopeMessage(days: number): string {
  if (days === 0) return 'Added today. Still fresh.';
  if (days === 1) return 'Been ignoring this for a day.';
  if (days <= 3) return `${days} days of dedicated avoidance.`;
  if (days <= 7) return `${days} days. Impressive commitment to noping.`;
  if (days <= 14) return `${days} days. This is a lifestyle now.`;
  if (days <= 30) return `${days} days. Have you considered just... not?`;
  return `${days} days. This task has achieved legendary status.`;
}

export function TaskItem({ task, onComplete, onDelete }: Props) {
  const cat = CATEGORY_CONFIG[task.category];
  const days = daysSince(task.createdAt);

  if (task.status === 'done') {
    const daysTaken = task.doneAt
      ? Math.floor((task.doneAt - task.createdAt) / (1000 * 60 * 60 * 24))
      : 0;
    return (
      <View style={[styles.card, styles.doneCard]}>
        <View style={styles.row}>
          <Text style={styles.categoryDot}>{cat.emoji}</Text>
          <Text style={[styles.title, styles.doneTitle]} numberOfLines={1}>
            {task.title}
          </Text>
          <Text style={styles.doneCheck}>✓</Text>
        </View>
        <Text style={styles.doneSubtext}>
          {daysTaken === 0
            ? 'Done same day. Who even are you?'
            : `Finally done after ${daysTaken} day${daysTaken === 1 ? '' : 's'}.`}
        </Text>
        <TouchableOpacity onPress={() => onDelete(task.id)} style={styles.deleteBtn}>
          <Text style={styles.deleteBtnText}>Remove</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.card, { borderLeftColor: cat.color, borderLeftWidth: 4 }]}>
      <View style={styles.row}>
        <Text style={styles.categoryDot}>{cat.emoji}</Text>
        <View style={styles.titleBlock}>
          <Text style={styles.title} numberOfLines={1}>
            {task.title}
          </Text>
          {task.note ? (
            <Text style={styles.note} numberOfLines={1}>
              {task.note}
            </Text>
          ) : null}
        </View>
        <View style={[styles.badge, { backgroundColor: badgeColor(days) }]}>
          <Text style={styles.badgeText}>{days}d</Text>
        </View>
      </View>
      <Text style={styles.nopeMsg}>{nopeMessage(days)}</Text>
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.btn, styles.doneBtn]}
          onPress={() => onComplete(task.id)}
        >
          <Text style={styles.doneBtnText}>I did it 🎉</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, styles.deleteActionBtn]}
          onPress={() => onDelete(task.id)}
        >
          <Text style={styles.deleteBtnText}>Nope forever</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function badgeColor(days: number) {
  if (days <= 1) return '#D1FAE5';
  if (days <= 7) return '#FEF3C7';
  if (days <= 14) return '#FED7AA';
  return '#FEE2E2';
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  doneCard: {
    backgroundColor: '#F9FAFB',
    borderLeftWidth: 4,
    borderLeftColor: '#10B981',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  categoryDot: {
    fontSize: 18,
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  doneTitle: {
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
    flex: 1,
  },
  note: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 1,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#374151',
  },
  nopeMsg: {
    fontSize: 12,
    color: '#6B7280',
    fontStyle: 'italic',
    marginTop: 6,
    marginLeft: 26,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  btn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  doneBtn: {
    backgroundColor: '#ECFDF5',
  },
  doneBtnText: {
    color: '#065F46',
    fontWeight: '600',
    fontSize: 13,
  },
  deleteActionBtn: {
    backgroundColor: '#FEF2F2',
  },
  deleteBtn: {
    marginTop: 6,
    alignSelf: 'flex-start',
    marginLeft: 26,
  },
  deleteBtnText: {
    color: '#EF4444',
    fontSize: 12,
    fontWeight: '500',
  },
  doneCheck: {
    fontSize: 18,
    color: '#10B981',
  },
  doneSubtext: {
    fontSize: 12,
    color: '#9CA3AF',
    fontStyle: 'italic',
    marginTop: 4,
    marginLeft: 26,
  },
});
