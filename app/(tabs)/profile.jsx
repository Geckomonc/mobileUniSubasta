import { Text, View } from "react-native";
import styles from "../../assets/styles/profile.styles";
import LogoutButton from "../../components/LogoutButton";
import ProfileHeader from "../../components/ProfileHeader";

export default function Profile() {
  return (
    <View style={styles.container}>
      <ProfileHeader />

      <View style={styles.statsRow}>
        <View>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Subastas creadas</Text>
        </View>
        <View>
          <Text style={styles.statNumber}>34</Text>
          <Text style={styles.statLabel}>Pujas realizadas</Text>
        </View>
        <View>
          <Text style={styles.statNumber}>8</Text>
          <Text style={styles.statLabel}>Subastas ganadas</Text>
        </View>
      </View>

      <LogoutButton />
    </View>
  );
}

