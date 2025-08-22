// MYTVProject/app/welcome.js
import React from 'react';
import { View, Text, Button, StyleSheet, Platform } from 'react-native';
import { useRouter } from 'expo-router'; // Import useRouter for navigation

export default function WelcomeScreen() {
  const router = useRouter(); // Initialize the router

  const handlePressExplore = () => {
    // Navigate to the 'index' route, which should be your treatments list.
    // If your treatments list is app/treatments.js, you'd use router.push('/treatments')
    // Assuming your treatments list is app/index.js (which maps to route '/')
    // or if you named it 'index' in your Stack.Screen in _layout.js
    router.push('/index');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Dental Hospital</Text>
      <Text style={styles.instructions}>
        Your journey to a healthier smile starts here.
      </Text>
      <View style={styles.buttonContainer}>
        <Button
          title="Explore Patient Portal"
          onPress={handlePressExplore}
          color={Platform.OS === 'android' ? '#007AFF' : undefined} // Example: Specific Android color
          // For TV, ensure Pressable with TV focus props might be better if Button is not behaving well
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20, // Add some horizontal padding
  },
  title: {
    fontSize: Platform.OS === 'web' ? 32 : 26, // Slightly larger font for web/TV
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
    textAlign: 'center',
  },
  instructions: {
    textAlign: 'center',
    fontSize: Platform.OS === 'web' ? 18 : 16,
    marginBottom: 30,
    color: '#555',
    maxWidth: '90%',
    lineHeight: 24, // Improve readability
  },
  buttonContainer: {
    // You can add styling to the button container if needed,
    // e.g., for width or specific TV focus behavior enhancements.
    minWidth: '60%', // Make button wider
    borderRadius: 8, // Add border radius
    overflow: 'hidden', // Ensure button color respects border radius on Android
  }
});

