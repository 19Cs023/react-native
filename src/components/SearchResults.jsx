import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SearchResults() {
  return (
    <View style={styles.container}>
      <Text>SearchResults Component</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});
