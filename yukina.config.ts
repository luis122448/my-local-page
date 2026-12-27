import I18nKeys from "./src/locales/keys";
import type { Configuration } from "./src/types/config";

const YukinaConfig: Configuration = {
  title: "Local Repository",
  subTitle: "Access and Link to the Local Repository",
  brandTitle: "Local Repository",

  description: "Self-hosted homelab start page linking the services of my private network.",

  // Only used for canonical/sitemap URLs; the page is served on the private network
  site: process.env.SITE_URL ?? "http://localhost:4321",

  locale: "en", // set for website language and date format

  navigators: [
    {
      nameKey: I18nKeys.nav_bar_home,
      href: "/",
    },
    {
      nameKey: I18nKeys.nav_bar_archive,
      href: "/archive",
    },
    {
      nameKey: I18nKeys.nav_bar_about,
      href: "/about",
    },
    {
      nameKey: I18nKeys.nav_bar_github,
      href: "https://github.com/luis122448",
    },
  ],

  username: "luis122448",
  sign: "Full Stack Developer",
  avatarUrl: "/l.webp",
  socialLinks: [
    {
      icon: "line-md:github-loop",
      link: "https://github.com/luis122448",
    },
  ],
  maxSidebarCategoryChip: 6, // It is recommended to set it to a common multiple of 2 and 3
  maxSidebarTagChip: 12,
  maxFooterCategoryChip: 6,
  maxFooterTagChip: 24,

  banners: [
    "/background.png"
  ],

  slugMode: "HASH", // 'RAW' | 'HASH'

  license: {
    name: "CC BY-NC-SA 4.0",
    url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
  },

  // WIP functions
  bannerStyle: "LOOP", // 'loop' | 'static' | 'hidden'
};

export default YukinaConfig;
