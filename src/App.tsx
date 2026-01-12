/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { SystemBars } from 'react-native-edge-to-edge';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Routes from './Routes';
import AppContent from './AppContent';

function App() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <KeyboardProvider statusBarTranslucent={true}>
          <SystemBars style={{ navigationBar: 'dark' }} />
          <AppContent />
        </KeyboardProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;

const styles = StyleSheet.create(() => ({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
}));
