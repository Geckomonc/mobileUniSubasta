import { Ionicons } from "@expo/vector-icons";
import { Alert, Text, TouchableOpacity } from "react-native";
import styles from "../assets/styles/profile.styles";
import COLORS from "../constants/colors";
import { useAuthStore } from "../store/authStore";

export default function LogoutButton() {
  const { logout } = useAuthStore();

  const handleLogout = () => {
    Alert.alert("Cerrar sesión", "¿Quieres salir de UniSubasta?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Salir", style: "destructive", onPress: logout },
    ]);
  };

  return (
    <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
      <Ionicons name="log-out-outline" size={18} color={COLORS.white} />
      <Text style={styles.logoutText}>Cerrar sesión</Text>
    </TouchableOpacity>
  );
}
