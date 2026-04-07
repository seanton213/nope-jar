import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTasksContext as useTasks } from '../hooks/TasksContext';
import { CATEGORY_CONFIG, Task, TaskCategory } from '../types';

function daysSince(ts: number) {
  return Math.floor((Date.now() - ts) / (1000 * 60 * 60 * 24));
}

function avgDaysToComplete(tasks: Task[]): number | null {
  const done = tasks.filter((t) => t.status === 'done' && t.doneAt);
  if (!done.length) return null;
  const total = done.reduce((sum, t) => sum + (t.doneAt! - t.createdAt), 0);
  return Math.round(total / done.length / (1000 * 60 * 60 * 24));
}

function categoryBreakdown(tasks: Task[]) {
  const counts: Record<string, number> = {};
  tasks.forEach((t) => {
    counts[t.category] = (counts[t.category] || 0) + 1;
  });
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
}

function nopePersonality(avoidanceScore: number): { title: string; desc: string } {
  if (avoidanceScore === 0) return { title: 'The Myth', desc: 'Zero avoidance score. Are you real?' };
  if (avoidanceScore < 10) return { title: 'Casual Noper', desc: 'You avoid things occasionally. Healthy, honestly.' };
  if (avoidanceScore < 30) return { title: 'Seasoned Avoider', desc: 'You have a system. It involves not doing things.' };
  if (avoidanceScore < 60) return { title: 'Professional Postponer', desc: 'You should teach a masterclass.' };
  return { title: 'Transcendent Noper', desc: "You've ascended beyond the concept of tasks." };
}

export function StatsScreen() {
  const { tasks, nopingTasks, doneTasks, longestNope } = useTasks();
  const insets = useSafeAreaInsets();

  const totalDaysAvoided = nopingTasks.reduce(
    (sum, t) => sum + daysSince(t.createdAt),
    0
  );
  const avg = avgDaysToComplete(tasks);
  const breakdown = categoryBreakdown(tasks);
  const personality = nopePersonality(totalDaysAvoided);
  const completionRate =
    tasks.length > 0 ? Math.round((doneTasks.length / tasks.length) * 100) : 0;

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Stats</Text>
        <Text style={styles.subtitle}>An honest look at yourself</Text>
      </View>

      {/* Personality Card */}
      <View style={[styles.card, styles.personalityCard]}>
        <Text style={styles.personalityLabel}>Your Nope Personality</Text>
        <Text style={styles.personalityTitle}>{personality.title}</Text>
        <Text style={styles.personalityDesc}>{personality.desc}</Text>
      </View>

      {/* Numbers Row */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNum}>{nopingTasks.length}</Text>
          <Text style={styles.statLabel}>In the jar</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNum}>{doneTasks.length}</Text>
          <Text style={styles.statLabel}>Escaped</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNum}>{completionRate}%</Text>
          <Text style={styles.statLabel}>Done rate</Text>
        </View>
      </View>

      {/* Avoidance Meter */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Total Days Avoided</Text>
        <Text style={styles.bigNum}>{totalDaysAvoided}</Text>
        <Text style={styles.cardSubtext}>
          {totalDaysAvoided === 0
            ? 'None. You either just started or you are a robot.'
            : totalDaysAvoided === 1
            ? 'One day. The jar is fresh.'
            : `That's ${Math.floor(totalDaysAvoided / 7)} week${Math.floor(totalDaysAvoided / 7) === 1 ? '' : 's'} of avoidance. Remarkable.`}
        </Text>
      </View>

      {/* Longest Nope */}
      {longestNope && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Longest Running Nope</Text>
          <Text style={styles.longestTitle} numberOfLines={2}>
            "{longestNope.title}"
          </Text>
          <Text style={styles.longestDays}>
            {daysSince(longestNope.createdAt)} days in the jar
          </Text>
        </View>
      )}

      {/* Avg Days to Complete */}
      {avg !== null && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Avg Days to Complete</Text>
          <Text style={styles.bigNum}>{avg}</Text>
          <Text style={styles.cardSubtext}>
            {avg <= 1
              ? 'Same day. Overachiever energy.'
              : avg <= 3
              ? 'Pretty quick, actually.'
              : avg <= 7
              ? 'About a week. Classic.'
              : 'You like to really let things marinate.'}
          </Text>
        </View>
      )}

      {/* Category Breakdown */}
      {breakdown.length > 0 && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>By Category</Text>
          {breakdown.map(([cat, count]) => {
            const cfg = CATEGORY_CONFIG[cat as TaskCategory];
            const pct = Math.round((count / tasks.length) * 100);
            return (
              <View key={cat} style={styles.catRow}>
                <Text style={styles.catEmoji}>{cfg.emoji}</Text>
                <View style={styles.catBarContainer}>
                  <View
                    style={[
                      styles.catBar,
                      { width: `${pct}%`, backgroundColor: cfg.color },
                    ]}
                  />
                </View>
                <Text style={styles.catCount}>{count}</Text>
              </View>
            );
          })}
        </View>
      )}

      {tasks.length === 0 && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>📊</Text>
          <Text style={styles.emptyText}>
            Add some tasks to your jar{'\n'}to see your avoidance stats.
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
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
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  personalityCard: {
    backgroundColor: '#6366F1',
    marginBottom: 12,
  },
  personalityLabel: {
    color: '#C7D2FE',
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  personalityTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 4,
  },
  personalityDesc: {
    color: '#E0E7FF',
    fontSize: 13,
    lineHeight: 18,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  statNum: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111827',
  },
  statLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    marginBottom: 8,
  },
  bigNum: {
    fontSize: 40,
    fontWeight: '800',
    color: '#111827',
  },
  cardSubtext: {
    fontSize: 13,
    color: '#6B7280',
    fontStyle: 'italic',
    marginTop: 4,
  },
  longestTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  longestDays: {
    fontSize: 13,
    color: '#EF4444',
    fontWeight: '500',
  },
  catRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  catEmoji: {
    fontSize: 16,
    width: 24,
  },
  catBarContainer: {
    flex: 1,
    height: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 4,
    overflow: 'hidden',
  },
  catBar: {
    height: 8,
    borderRadius: 4,
  },
  catCount: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    width: 20,
    textAlign: 'right',
  },
  emptyState: {
    alignItems: 'center',
    padding: 32,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 15,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
  },
});
