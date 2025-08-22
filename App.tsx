import { registerRootComponent } from 'expo';
import React, { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

function App() {

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Dental Hospital</Text>
      <Text style={styles.instructions}>
        Your journey to a healthier smile starts here.
      </Text>
      <Button
        title="Go to Index Page Content"
        onPress={() => ''}
        color="#841584"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  instructions: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  }
});

export default App; // Keep for Metro
registerRootComponent(App); // Register the App component
