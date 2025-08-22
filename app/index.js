import React from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  Image,
  StyleSheet,
  Dimensions,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';

// Sample treatments data
import treatments from "../assets/treatment.json"
const windowWidth = Dimensions.get('window').width;
const numColumns = 3;
const itemSize = windowWidth / numColumns - 30;

export default function Index() {
  const router = useRouter();

  const renderItem = ({ item }) => (
    <Pressable
      style={({ focused }) => [
        styles.item,
        { width: itemSize, height: itemSize },
        focused && styles.focused,
      ]}
      onPress={() => router.push(`/treatment/${treatment.id}`)}
      android_tvFocusable={true} // TV focusable prop
    >
      <Image source={{ uri: item.icon }} style={styles.icon} />
      <Text style={styles.name} numberOfLines={1}>
        {item.name}
      </Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select a Treatment</Text>
      <FlatList
        data={treatments}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={numColumns}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white', // TV dark background
    backgroundColor: 'white', // TV dark background
    paddingTop: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 36,
    color: 'black',
    marginBottom: 30,
  },
  listContainer: {
    paddingBottom: 30,
  },
  item: {
    borderRadius: 12,
    backgroundColor: '#222',
    margin: 10,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  focused: {
    borderColor: '#00f', // Focus outline color on TV
    borderWidth: 4,
    backgroundColor: 'white',
  },
  icon: {
    width: itemSize * 0.7,
    height: itemSize * 0.7,
    marginBottom: 15,
    resizeMode: 'contain',
  },
  name: {
    fontSize: 20,
    color: '#fff',
    textAlign: 'center',
  },
});
