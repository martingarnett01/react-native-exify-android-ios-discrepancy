import { useState } from "react";
import {
  Button,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { read } from "@lodev09/react-native-exify";

export default function Index() {
  const [exifData, setExifData] = useState<object | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function pickImage() {
    setExifData(null);
    setError(null);

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: false,
      quality: 1,
    });

    if (result.canceled) return;

    const uri = result.assets[0].uri;
    try {
      const data = await read(uri);
      console.log("EXIF data (raw):", JSON.stringify(data, null, 2));
      setExifData(data ?? null);
    } catch (e) {
      setError(String(e));
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>EXIF Bug Repro</Text>
      <Text style={styles.subheading}>
        Pick a DSLR/mirrorless photo to read its EXIF data.{"\n"}
        On Android, Make and Model will be undefined.
      </Text>
      <Button title="Pick Image" onPress={pickImage} />
      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : null}
      {exifData ? (
        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
          <Text style={styles.json}>
            {JSON.stringify(exifData, null, 2)}
          </Text>
        </ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subheading: {
    fontSize: 14,
    color: "#555",
    marginBottom: 16,
  },
  error: {
    color: "red",
    marginTop: 12,
  },
  scroll: {
    marginTop: 16,
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  json: {
    fontFamily: "monospace",
    fontSize: 12,
    color: "#222",
  },
});
