import { StyleSheet } from "react-native";
import COLORS from "../../constants/colors";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 16,
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: 16,
    marginBottom: 12,
    color: COLORS.textPrimary,
  },
  banner: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bannerTitle: {
    fontSize: 16,
    color: COLORS.white,
    fontWeight: "600",
  },
  bannerSubtitle: {
    fontSize: 14,
    color: COLORS.white,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: 8,
    marginTop: 16,
  },
  auctionCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  auctionImage: {
    width: "100%",
    height: 140,
  },
  auctionInfo: {
    padding: 12,
  },
  auctionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },
  auctionSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  auctionMetaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  currentBid: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.primaryDark,
  },
  timeBadge: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  timeText: {
    color: COLORS.white,
    fontSize: 12,
  },
});
