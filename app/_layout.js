// MYTVProject/app/_layout.js
import { Stack } from 'expo-router';
import React from 'react';

export default function RootLayout() {
  return (
    <Stack initialRouteName="welcome"> {/* <--- THIS MAKES welcome.js THE LANDING PAGE */}
      <Stack.Screen
        name="welcome" // This refers to app/welcome.js
        options={{
          title: 'Welcome',
          // headerShown: false, // Optionally hide the header for the welcome screen
        }}
      />
      <Stack.Screen
        name="index" // This refers to app/index.js (your treatments list)
        options={{ title: 'Select Treatment' }}
      />
      <Stack.Screen
        name="treatment/[id]" // Refers to app/treatment/[id].js
        options={{ title: 'Treatment Details' }}
      />
      {/* Add any other screens you might have */}
    </Stack>
  );
}

