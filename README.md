# The Nope Jar 🫙

A procrastination tracker for things you keep not doing. Log tasks you're avoiding, watch the shame counter tick up, and earn passive-aggressive comments the longer you ignore them.

## What it does

- **The Jar** — active tasks you're avoiding, sorted newest-first with a "days ignored" badge
- **Done** — completed tasks with notes like "Finally done after 11 days"
- **Stats** — avoidance personality type, total days avoided, category breakdown, average time to complete

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [Expo CLI](https://docs.expo.dev/get-started/installation/) — installed automatically via `npx`
- For iOS: Xcode + iOS Simulator (Mac only)
- For Android: Android Studio + emulator, or a physical device with [Expo Go](https://expo.dev/go)

## Getting started

```bash
cd nope-jar
npm install
npx expo start
```

This opens the Expo dev server. From there:

| Key | Action |
|-----|--------|
| `i` | Open iOS Simulator |
| `a` | Open Android emulator |
| `w` | Open in browser (limited — no AsyncStorage) |

Or scan the QR code with the **Expo Go** app on your phone.

## Run on a specific platform directly

```bash
npm run ios       # iOS Simulator
npm run android   # Android emulator
npm run web       # Browser
```

## Testing

### Automated

There is no Jest/testing-library suite — this is a UI exemplar. The primary automated check is TypeScript:

```bash
npx tsc --noEmit
```

### Manual QA checklist

Run the app on a simulator or device (`npm run ios` / `npm run android`) and walk through:

**Adding tasks**
- [ ] Tap **+ Add** → modal sheet slides up
- [ ] Submit with an empty title is blocked (Add button is disabled)
- [ ] Each category pill can be selected and highlights correctly
- [ ] A task with a note saves the note; a task without one shows none
- [ ] After adding, the modal closes and the new task appears at the top of The Jar

**The Jar**
- [ ] Days badge shows `0d` for a brand-new task
- [ ] Passive-aggressive copy below each task matches the days-ignored tier
- [ ] Tapping **I did it 🎉** moves the task to Done and removes it from the Jar
- [ ] Tapping **Nope forever** shows a confirmation alert before deleting
- [ ] Empty state ("Jar is empty. Suspicious.") appears when no active tasks exist

**Done tab**
- [ ] Completed tasks appear with strikethrough title and a green ✓
- [ ] "Finally done after N days" copy is correct (same-day shows special message)
- [ ] Tapping **Remove** deletes the entry
- [ ] Empty state shows when nothing is done yet

**Stats tab**
- [ ] Personality type, numbers, and category bars update as tasks are added/completed
- [ ] "Longest Running Nope" card shows the oldest active task
- [ ] All cards are absent / show empty state when the task list is empty

**Persistence**
- [ ] Close and reopen the app — all tasks survive (AsyncStorage)
- [ ] Complete a task, reopen — it appears in Done, not the Jar

## Project structure

```
nope-jar/
├── App.tsx                        # Root: context provider, tab state, add modal
├── src/
│   ├── types/index.ts             # Task type, TaskCategory, CATEGORY_CONFIG
│   ├── hooks/
│   │   ├── useTasks.ts            # All task logic + AsyncStorage persistence
│   │   └── TasksContext.tsx       # React context so all screens share state
│   ├── components/
│   │   ├── TaskItem.tsx           # Task card with passive-aggressive copy
│   │   └── TabBar.tsx             # Custom bottom tab bar
│   └── screens/
│       ├── JarScreen.tsx          # Active tasks list
│       ├── DoneScreen.tsx         # Completed tasks list
│       ├── StatsScreen.tsx        # Avoidance analytics
│       └── AddTaskScreen.tsx      # Modal sheet to add a task
```

## Key dependencies

| Package | Why |
|---------|-----|
| `@react-native-async-storage/async-storage` | Persist tasks across launches |
| `react-native-safe-area-context` | Respect notches and home indicators |
| `expo-status-bar` | Status bar control |

> `@react-navigation/*` is installed but not used — navigation is handled manually with a custom tab bar and a `Modal` sheet, keeping the dependency surface small for an exemplar.
