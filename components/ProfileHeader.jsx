import { Image } from "expo-image";
import { Text, View } from "react-native";
import styles from "../assets/styles/profile.styles";
import { useAuthStore } from "../store/authStore";

export default function ProfileHeader() {
  const { user } = useAuthStore();
  if (!user) return null;

  return (
    <View style={styles.headerRow}>
      <Image source={{ uri: user.avatarUrl }} style={styles.profileImage} />
      <View style={styles.profileInfo}>
        <Text style={styles.username}>{user.name}</Text>
        <Text style={styles.handle}>{user.email}</Text>
      </View>
    </View>
  );
}
