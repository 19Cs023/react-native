import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function UserAccount() {
  return (
    <View style={styles.container}>
      <Text>UserAccount Component</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});
