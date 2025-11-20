import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Image, TouchableOpacity, View } from "react-native";

export default function ImageUploader() {
  const [images, setImages] = useState([]);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      base64: true,
      allowsMultipleSelection: true,
      selectionLimit: 3,
    });

    if (!result.canceled) {
      setImages(result.assets);
    }
  };

  return (
    <View>
      <View style={{ flexDirection: "row", gap: 10 }}>
        {[0, 1, 2].map((i) => (
          <TouchableOpacity
            key={i}
            onPress={pickImage}
            style={{
              width: 100,
              height: 100,
              backgroundColor: "#d8e6d8",
              borderRadius: 10,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {images[i] ? (
              <Image
                source={{ uri: images[i].uri }}
                style={{ width: "100%", height: "100%", borderRadius: 10 }}
              />
            ) : (
              <Ionicons name="add" size={30} color="white" />
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
