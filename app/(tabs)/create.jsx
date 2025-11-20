import { useState } from "react";
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import styles from "../../assets/styles/create.styles";
import ImageUploader from "../../components/ImageUploader";
import { useAuctionStore } from "../../store/auctionStore";
import { useAuthStore } from "../../store/authStore";

export default function Create() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState(24); // horas
  const { token } = useAuthStore();
  const { createAuction } = useAuctionStore();

  const handleSubmit = async () => {
    if (!title || !description) {
      Alert.alert("Campos incompletos", "Completa nombre y descripción");
      return;
    }

    try {
      await createAuction(token, {
        title,
        description,
        durationHours: duration,
        // TODO: enviar imágenes y categoría
      });
      Alert.alert("Subasta creada", "Tu subasta ha sido publicada");
      setTitle("");
      setDescription("");
      setDuration(24);
    } catch (e) {
      Alert.alert("Error", e.message);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Publicar producto</Text>

      <ImageUploader />

      <Text style={styles.label}>Nombre del producto</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej: Portátil Dell"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Descripción</Text>
      <TextInput
        style={styles.textArea}
        placeholder="Describe el estado del producto..."
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>Duración de la subasta</Text>
      <View style={styles.durationRow}>
        {[24, 48, 72].map((h) => (
          <TouchableOpacity
            key={h}
            onPress={() => setDuration(h)}
            style={[
              styles.durationButton,
              duration === h && styles.durationButtonActive,
            ]}
          >
            <Text
              style={[
                styles.durationText,
                duration === h && styles.durationTextActive,
              ]}
            >
              {h} h
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Publicar subasta</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

