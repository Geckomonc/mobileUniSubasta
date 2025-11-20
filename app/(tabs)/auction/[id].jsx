import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
    Alert,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity
} from "react-native";
import Loader from "../../../components/Loader";
import COLORS from "../../../constants/colors";
import { useAuctionStore } from "../../../store/auctionStore";
import { useAuthStore } from "../../../store/authStore";

export default function AuctionDetail() {
  const { id } = useLocalSearchParams();
  const { token } = useAuthStore();
  const { fetchAuctionById, placeBid } = useAuctionStore();

  const [auction, setAuction] = useState(null);
  const [amount, setAmount] = useState("");

  const loadData = async () => {
    try {
      const data = await fetchAuctionById(token, id);
      setAuction(data);
    } catch (e) {
      Alert.alert("Error", e.message);
    }
  };

  useEffect(() => {
    if (token && id) loadData();
  }, [token, id]);

  const handleBid = async () => {
    try {
      await placeBid(token, id, Number(amount));
      Alert.alert("Puja registrada", "Tu oferta ha sido enviada");
      setAmount("");
      loadData();
    } catch (e) {
      Alert.alert("Error", e.message);
    }
  };

  if (!auction) return <Loader />;

  return (
    <ScrollView style={{ flex: 1, padding: 16, backgroundColor: COLORS.background }}>
      <Image source={{ uri: auction.coverImage }} style={{ width: "100%", height: 220, borderRadius: 16 }} />

      <Text style={{ fontSize: 22, fontWeight: "700", marginTop: 16 }}>
        {auction.title}
      </Text>
      <Text style={{ color: COLORS.textSecondary, marginTop: 4 }}>
        Puja actual: ${auction.currentBid}
      </Text>

      <Text style={{ marginTop: 16 }}>{auction.description}</Text>

      <Text style={{ marginTop: 16, fontWeight: "600" }}>
        Termina en: {auction.remainingTime}
      </Text>

      <Text style={{ marginTop: 24, fontWeight: "600" }}>Mi oferta</Text>
      <TextInput
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        placeholder="$0"
        style={{
          marginTop: 8,
          backgroundColor: COLORS.inputBackground,
          borderRadius: 10,
          borderWidth: 1,
          borderColor: COLORS.border,
          paddingHorizontal: 12,
          paddingVertical: 10,
        }}
      />

      <TouchableOpacity
        style={{
          marginTop: 16,
          backgroundColor: COLORS.primary,
          borderRadius: 12,
          paddingVertical: 14,
          alignItems: "center",
        }}
        onPress={handleBid}
      >
        <Text style={{ color: COLORS.white, fontWeight: "600", fontSize: 16 }}>Pujar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
