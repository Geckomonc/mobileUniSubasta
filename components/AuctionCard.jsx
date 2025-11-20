import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import styles from "../assets/styles/home.styles";

export default function AuctionCard({ auction }) {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.auctionCard}
      onPress={() => router.push(`/(tabs)/auction/${auction.id}`)}
    >
      <Image source={{ uri: auction.coverImage }} style={styles.auctionImage} />
      <View style={styles.auctionInfo}>
        <Text style={styles.auctionTitle}>{auction.title}</Text>
        <Text style={styles.auctionSubtitle}>{auction.shortDescription}</Text>

        <View style={styles.auctionMetaRow}>
          <Text style={styles.currentBid}>${auction.currentBid}</Text>
          <View style={styles.timeBadge}>
            <Ionicons name="time-outline" size={14} color="white" />
            <Text style={styles.timeText}>{auction.remainingTime}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
