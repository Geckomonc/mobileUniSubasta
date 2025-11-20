import { Text, TouchableOpacity, View } from "react-native";
import { useGoogleAuth } from "../../hooks/useGoogleAuth";
import { useAuthStore } from "../../store/authStore";

export default function Login() {
  const { promptAsync, request } = useGoogleAuth();
  const { isLoading } = useAuthStore();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>Unisubastas</Text>

      <TouchableOpacity
        style={{
          backgroundColor: "#4285F4",
          padding: 15,
          borderRadius: 10,
          minWidth: 220,
          alignItems: "center",
        }}
        disabled={!request || isLoading}
        onPress={() => promptAsync()}
      >
        <Text style={{ color: "white", fontWeight: "bold" }}>
          Continuar con Google
        </Text>
      </TouchableOpacity>
    </View>
  );
}
