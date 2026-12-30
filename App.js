import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import CourseListScreen from './src/screens/CourseListScreen';

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <CourseListScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
});