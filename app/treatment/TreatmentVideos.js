import React from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  Dimensions,
  Pressable,
} from 'react-native';
import { Video } from 'expo-av';
import { useRouter, useLocalSearchParams } from 'expo-router';

import treatments from "../assets/treatment.json"

export default function TreatmentVideo() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const treatment = treatments.find((t) => t.id === id);

  const { width } = Dimensions.get('window');

  if (!treatment) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Treatment not found</Text>
        <Button title="Back" onPress={() => router.back()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{treatment.name}</Text>

      <Video
        source={{ uri: treatment.videoUrl }}
        style={{
          width: width - 100,
          height: (width - 100) * (9 / 16),
          borderRadius: 12,
          backgroundColor: '#000',
          marginBottom: 30,
        }}
        useNativeControls
        resizeMode="contain"
        shouldPlay={true}
      />

      <Pressable
        style={({ focused }) => [styles.button, focused && styles.focusedButton]}
        android_tvFocusable={true}
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>Back to List</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    paddingTop: 40,
  },
  title: {
    fontSize: 36,
    color: '#fff',
    marginBottom: 30,
  },
  button: {
    paddingHorizontal: 40,
    paddingVertical: 15,
    backgroundColor: '#222',
    borderRadius: 10,
  },
  focusedButton: {
    borderColor: '#00f',
    borderWidth: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 20,
    textAlign: 'center',
  },
});
