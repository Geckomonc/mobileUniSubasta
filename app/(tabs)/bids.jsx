import { useEffect } from "react";
import { ScrollView, Text } from "react-native";
import styles from "../../assets/styles/bids.styles";
import Loader from "../../components/Loader";
import ParticipationCard from "../../components/ParticipationCard";
import { useAuctionStore } from "../../store/auctionStore";
import { useAuthStore } from "../../store/authStore";

export default function Bids() {
  const { token } = useAuthStore();
  const { myBids, fetchMyBids, isLoading } = useAuctionStore();

  useEffect(() => {
    if (token) fetchMyBids(token);
  }, [token]);

  if (isLoading) return <Loader />;

  const active = myBids.filter((b) => b.status === "WINNING" || b.status === "OUTBID");
  const finished = myBids.filter((b) => b.status === "FINISHED");

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Mis participaciones</Text>

      <Text style={styles.sectionTitle}>Activas</Text>
      {active.map((b) => (
        <ParticipationCard key={b.id} bid={b} />
      ))}

      <Text style={styles.sectionTitle}>Terminadas</Text>
      {finished.map((b) => (
        <ParticipationCard key={b.id} bid={b} />
      ))}
    </ScrollView>
  );
}

