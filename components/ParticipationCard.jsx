import { Image } from "expo-image";
import { Text, TouchableOpacity, View } from "react-native";
import styles from "../assets/styles/bids.styles";

export default function ParticipationCard({ bid }) {
  const isWinning = bid.status === "WINNING";

  return (
    <View style={styles.card}>
      <Image source={{ uri: bid.auction.coverImage }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title}>{bid.auction.title}</Text>
        <Text style={styles.subtitle}>Tu oferta: ${bid.amount}</Text>
        <Text style={isWinning ? styles.statusWinning : styles.statusLosing}>
          {isWinning ? "Vas ganando" : "Superado"}
        </Text>
      </View>
      <TouchableOpacity style={styles.actionButton}>
        <Text style={styles.actionText}>Ver oferta</Text>
      </TouchableOpacity>
    </View>
  );
}
