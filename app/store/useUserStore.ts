import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { UserProfile } from '../utils/schema';

export type UserProfileState = {
  profile?: UserProfile;
};

type UserProfileActions = {
  setProfile: (profile?: UserProfile) => void;
};

export const useUserStore = create<UserProfileState & UserProfileActions>()(
  immer((set) => ({
    profile: undefined,
    setProfile: (profile) =>
      set((state) => {
        state.profile = profile;
      })
  }))
);

