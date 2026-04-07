import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Modal } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TabBar } from './src/components/TabBar';
import { TasksProvider } from './src/hooks/TasksContext';
import { AddTaskScreen } from './src/screens/AddTaskScreen';
import { DoneScreen } from './src/screens/DoneScreen';
import { JarScreen } from './src/screens/JarScreen';
import { StatsScreen } from './src/screens/StatsScreen';

type Tab = 'jar' | 'done' | 'stats';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('jar');
  const [showAdd, setShowAdd] = useState(false);

  function renderTab() {
    switch (activeTab) {
      case 'jar':
        return <JarScreen onAddPress={() => setShowAdd(true)} />;
      case 'done':
        return <DoneScreen />;
      case 'stats':
        return <StatsScreen />;
    }
  }

  return (
    <SafeAreaProvider>
      <TasksProvider>
        <StatusBar style="dark" />
        {renderTab()}
        <TabBar activeTab={activeTab} onTabChange={setActiveTab} />

        <Modal
          visible={showAdd}
          animationType="slide"
          presentationStyle="pageSheet"
          onRequestClose={() => setShowAdd(false)}
        >
          <SafeAreaProvider>
            <AddTaskScreen onDone={() => setShowAdd(false)} />
          </SafeAreaProvider>
        </Modal>
      </TasksProvider>
    </SafeAreaProvider>
  );
}
