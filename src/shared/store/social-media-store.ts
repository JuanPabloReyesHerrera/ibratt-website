// store/social-media.store.ts
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { siteConfig } from "@/config/site";
import { SocialMediaActions, SocialMediaState } from "../types";

// Los links reales salen de siteConfig; las redes sin link no se muestran
const initialState: SocialMediaState = {
  socialMedia: {
    instagram: {
      link: siteConfig.socialsMedia.instagram.url.toString(),
      userId: `@${siteConfig.socialsMedia.instagram.userId}`,
    },
    facebook: { link: "" },
    youtube: { link: siteConfig.platform.youtube },
    tiktok: { link: "" },
    beatstars: { link: "" },
    x: { link: "" },
    threads: { link: "" },
    whatsapp: { link: siteConfig.socialsMedia.whatsapp.url },
  },
};

export const useSocialMediaStore = create<
  SocialMediaState & SocialMediaActions
>()(
  devtools(
    (set) => ({
      ...initialState,

      updateEntry: (page, entry) =>
        set(
          (state) => ({
            socialMedia: {
              ...state.socialMedia,
              [page]: { ...state.socialMedia[page], ...entry },
            },
          }),
          false,
          "socialMedia/update",
        ),

      resetEntry: (page) =>
        set(
          (state) => ({
            socialMedia: {
              ...state.socialMedia,
              [page]: { link: "" },
            },
          }),
          false,
          "socialMedia/reset",
        ),
    }),
    { name: "SocialMediaStore" },
  ),
);
