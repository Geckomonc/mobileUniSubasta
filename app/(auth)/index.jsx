import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator, Image, Text, TouchableOpacity, View } from "react-native";
import styles from "../../assets/styles/login.styles";
import { useGoogleAuth } from "../../hooks/useGoogleAuth";
import { useAuthStore } from "../../store/authStore";

export default function Login() {
  const { isLoading } = useAuthStore();
  const { promptAsync, request } = useGoogleAuth();

  return (
    <View style={styles.container}>
      <Image 
        source={require("../../assets/images/login.png")} 
        style={styles.illustration}
      />

      <Text style={styles.title}>Bienvenido a UniSubasta</Text>
      <Text style={styles.subtitle}>
        Ingresa con tu correo institucional
      </Text>

      <TouchableOpacity
        style={styles.googleButton}
        onPress={() => promptAsync()}
        disabled={!request || isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="white" />
        ) : (
          <>
            <Ionicons name="logo-google" size={20} color="white" />
            <Text style={styles.googleText}>Continuar con Google</Text>
          </>
        )}
      </TouchableOpacity>
    </View>
  );
}

