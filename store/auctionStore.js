import { create } from "zustand";
import { API_URL } from "../constants/api";

export const useAuctionStore = create((set, get) => ({
  auctions: [],
  myAuctions: [],
  myBids: [],
  isLoading: false,

  fetchAuctions: async (token) => {
    try {
      set({ isLoading: true });
      const res = await fetch(`${API_URL}/auctions`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Error al cargar subastas");
      set({ auctions: data });
    } catch (e) {
      console.log("fetchAuctions error", e);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchMyAuctions: async (token) => {
    try {
      const res = await fetch(`${API_URL}/auctions/mine`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Error al cargar mis subastas");
      set({ myAuctions: data });
    } catch (e) {
      console.log("fetchMyAuctions error", e);
    }
  },

  fetchMyBids: async (token) => {
    try {
      const res = await fetch(`${API_URL}/bids/mine`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Error al cargar mis participaciones");
      set({ myBids: data });
    } catch (e) {
      console.log("fetchMyBids error", e);
    }
  },

  createAuction: async (token, payload) => {
    const res = await fetch(`${API_URL}/auctions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al crear subasta");
    // refrescar mis subastas
    const { fetchMyAuctions } = get();
    fetchMyAuctions(token);
    return data;
  },

  placeBid: async (token, auctionId, amount) => {
    const res = await fetch(`${API_URL}/auctions/${auctionId}/bid`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ amount }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al pujar");
    return data;
  },

  fetchAuctionById: async (token, id) => {
    const res = await fetch(`${API_URL}/auctions/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al cargar subasta");
    return data;
  },
}));

