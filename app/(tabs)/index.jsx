import { useEffect } from "react";
import { ScrollView, Text } from "react-native";
import styles from "../../assets/styles/home.styles";
import AuctionCard from "../../components/AuctionCard";
import Loader from "../../components/Loader";
import { useAuctionStore } from "../../store/auctionStore";
import { useAuthStore } from "../../store/authStore";

export default function Home() {
  const { token } = useAuthStore();
  const { auctions, fetchAuctions, isLoading } = useAuctionStore();

  useEffect(() => {
    if (token) fetchAuctions(token);
  }, [token]);

  if (isLoading) return <Loader />;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>UniSubasta</Text>

      <Text style={styles.sectionTitle}>Subastas activas</Text>
      {auctions.map((a) => (
        <AuctionCard key={a.id} auction={a} />
      ))}
    </ScrollView>
  );
}

