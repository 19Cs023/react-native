import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Navigation() {
  return (
    <View style={styles.container}>
      <Text>Navigation Component</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#eee' }
});
