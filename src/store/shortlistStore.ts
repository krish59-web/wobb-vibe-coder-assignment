import { create } from "zustand";
import type { UserProfileSummary } from "@/types";

interface ShortlistState {
  selectedProfiles: UserProfileSummary[];
  addProfile: (profile: UserProfileSummary) => void;
  removeProfile: (username: string) => void;
}

export const useShortlistStore = create<ShortlistState>((set) => ({
  selectedProfiles: JSON.parse(
    localStorage.getItem("selectedProfiles") || "[]"
  ),

  addProfile: (profile) =>
    set((state) => {
      if (
        state.selectedProfiles.some((p) => p.username === profile.username)
      ) {
        return state;
      }

      const updated = [...state.selectedProfiles, profile];
      localStorage.setItem("selectedProfiles", JSON.stringify(updated));

      return { selectedProfiles: updated };
    }),

  removeProfile: (username) =>
    set((state) => {
      const updated = state.selectedProfiles.filter(
        (p) => p.username !== username
      );

      localStorage.setItem("selectedProfiles", JSON.stringify(updated));

      return { selectedProfiles: updated };
    }),
}));
