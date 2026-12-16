import type { Artist, HeroBanner, LiveEvent, News, Release } from "@/types/models";

/**
 * Curated Bogor archive fallback — ONLY rendered when the backend API returns
 * an empty array or is offline during local frontend development.
 * Live API data from compro-tromagnon-service always takes 100% precedence.
 */
export const FALLBACK_ARTISTS: Artist[] = [
  {
    id: "fallback-artist-pineline",
    name: "Pineline",
    slug: "pineline",
    bio: "Sleepy youth gaze unit from Bogor crafting hazy, sun-drenched shoegaze and dream pop anchored by lush guitars and nostalgic melodies.",
    photo_url: "/assets/placeholder-cover.jpg",
    genre: ["Shoegaze", "Dream Pop"],
    social_links: {
      instagram: "https://instagram.com/pineandline",
      bandcamp: "https://tromagnonrecords.bandcamp.com/album/pressure",
    },
    status: "active",
  },
  {
    id: "fallback-artist-igig",
    name: "I Give I Gave",
    slug: "i-give-i-gave",
    bio: "Earnest midwest emo ensemble channeling rain-soaked guitar interplay and raw, confessional lyricism from the hometown.",
    photo_url: "/assets/placeholder-cover.jpg",
    genre: ["Midwest Emo", "Indie Rock"],
    social_links: {
      instagram: "https://instagram.com/igiveigaveband",
      bandcamp: "https://tromagnonrecords.bandcamp.com/track/to-you-wherever-you-are-my-best-prayer",
    },
    status: "active",
  },
  {
    id: "fallback-artist-georgia-querer",
    name: "Georgia Querer",
    slug: "georgia-querer",
    bio: "Atmospheric indie and slow-burn ambient storyteller assembling small archives of sound, memory, and quiet cinema.",
    photo_url: "/assets/placeholder-cover.jpg",
    genre: ["Ambient", "Atmospheric Indie"],
    social_links: {
      instagram: "https://instagram.com/georgiaquerer",
      bandcamp: "https://tromagnonrecords.bandcamp.com/album/elusive-things",
    },
    status: "active",
  },
  {
    id: "fallback-artist-gluecollin",
    name: "Gluecollin",
    slug: "gluecollin",
    bio: "Airy indie-pop act from the rain city balancing soft-focus nostalgia, sunlit hooks, and dreamy bedroom arrangements.",
    photo_url: "/assets/placeholder-cover.jpg",
    genre: ["Indie Pop", "Dream Pop"],
    social_links: {
      instagram: "https://instagram.com/gluecollin",
      bandcamp: "https://tromagnonrecords.bandcamp.com/track/in-between",
    },
    status: "active",
  },
  {
    id: "fallback-artist-buff",
    name: "Buff",
    slug: "buff",
    bio: "Deadpan slowcore trio from Bogor embracing minimal grooves, unvarnished tones, and lo-fi Nintendo DS visual craft.",
    photo_url: "/assets/placeholder-cover.jpg",
    genre: ["Slowcore", "Lo-Fi"],
    social_links: {
      instagram: "https://instagram.com/buffmusic_",
      bandcamp: "https://tromagnonrecords.bandcamp.com/album/kangaroo-low",
    },
    status: "active",
  },
  {
    id: "fallback-artist-tbd",
    name: "The Basement Dry",
    slug: "the-basement-dry",
    bio: "A baby-step indie-rock quartet rooted in Bogor's DIY gig circuit and featured in the Satelit vinyl compilation showcase.",
    photo_url: "/assets/placeholder-cover.jpg",
    genre: ["Indie Rock", "Alternative"],
    social_links: {
      instagram: "https://instagram.com/thebasementdry",
      bandcamp: "https://tromagnonrecords.bandcamp.com/track/karam",
    },
    status: "active",
  },
  {
    id: "fallback-artist-pastula",
    name: "Pastula",
    slug: "pastula",
    bio: "Urban-industrial narrative indie and post-punk chronicling city noise, alienation, and midnight reflections.",
    photo_url: "/assets/placeholder-cover.jpg",
    genre: ["Post-Punk", "Alternative"],
    social_links: {
      instagram: "https://instagram.com/pastu_la",
      bandcamp: "https://tromagnonrecords.bandcamp.com/track/bahkan-bayanganku-pun-pergi",
    },
    status: "active",
  },
  {
    id: "fallback-artist-telly-blue",
    name: "Telly Blue",
    slug: "telly-blue",
    bio: "Loud, tactile noise-pop and shoegaze collective bringing punk-collage energy to Bogor and Synchronize Festival's Satelit stage.",
    photo_url: "/assets/placeholder-cover.jpg",
    genre: ["Noise-Pop", "Shoegaze"],
    social_links: {
      instagram: "https://instagram.com/tellyblueee",
      bandcamp: "https://tromagnonrecords.bandcamp.com/album/both-sides-hi-heels-stumble-friday-holy-inhaler",
    },
    status: "active",
  },
];

export const FALLBACK_RELEASES: Release[] = [
  {
    id: "fallback-rel-1",
    artist_id: "fallback-artist-igig",
    artist: FALLBACK_ARTISTS[1],
    title: "To You, Wherever You Are, My Best Prayer",
    slug: "to-you-wherever-you-are-my-best-prayer",
    release_year: 2026,
    format: ["SINGLE", "DIGITAL"],
    artwork_url: "/assets/placeholder-cover.jpg",
    description: "Soft edges, heavy feelings — I Give I Gave's late-2026 single following their appearance on Revolution Autumn Vol. 3.",
    streaming_links: {
      bandcamp: "https://tromagnonrecords.bandcamp.com/track/to-you-wherever-you-are-my-best-prayer",
    },
    status: "published",
  },
  {
    id: "fallback-rel-2",
    artist_id: "fallback-artist-pineline",
    artist: FALLBACK_ARTISTS[0],
    title: "Pressure",
    slug: "pressure",
    release_year: 2026,
    format: ["EP", "CASSETTE", "DIGITAL"],
    artwork_url: "/assets/placeholder-cover.jpg",
    description: "Four-track sleepy youth gaze EP recorded in Bogor, capturing lush feedback walls and warm afternoon melancholy.",
    streaming_links: {
      bandcamp: "https://tromagnonrecords.bandcamp.com/album/pressure",
    },
    status: "published",
  },
  {
    id: "fallback-rel-3",
    artist_id: "fallback-artist-georgia-querer",
    artist: FALLBACK_ARTISTS[2],
    title: "Elusive Things",
    slug: "elusive-things",
    release_year: 2026,
    format: ["LP", "DIGITAL"],
    artwork_url: "/assets/placeholder-cover.jpg",
    description: "Seven-track atmospheric full-length — a small archive of photographs and stories collected from different lives.",
    streaming_links: {
      bandcamp: "https://tromagnonrecords.bandcamp.com/album/elusive-things",
    },
    status: "published",
  },
  {
    id: "fallback-rel-4",
    artist_id: "fallback-artist-gluecollin",
    artist: FALLBACK_ARTISTS[3],
    title: "In Between",
    slug: "in-between",
    release_year: 2026,
    format: ["SINGLE", "DIGITAL"],
    artwork_url: "/assets/placeholder-cover.jpg",
    description: "A shimmering debut single from Bogor's new dream-pop voice.",
    streaming_links: {
      bandcamp: "https://tromagnonrecords.bandcamp.com/track/in-between",
    },
    status: "published",
  },
  {
    id: "fallback-rel-5",
    artist_id: "fallback-artist-buff",
    artist: FALLBACK_ARTISTS[4],
    title: "Kangaroo / Low",
    slug: "kangaroo-low",
    release_year: 2026,
    format: ["MAXI-SINGLE", "DIGITAL"],
    artwork_url: "/assets/placeholder-cover.jpg",
    description: "Two-track slowcore maxi-single accompanied by a lo-fi lyric video animated on a Nintendo DS.",
    streaming_links: {
      bandcamp: "https://tromagnonrecords.bandcamp.com/album/kangaroo-low",
    },
    status: "published",
  },
  {
    id: "fallback-rel-6",
    artist_id: "fallback-artist-tbd",
    artist: FALLBACK_ARTISTS[5],
    title: "Karam",
    slug: "karam",
    release_year: 2025,
    format: ["SINGLE", "DIGITAL"],
    artwork_url: "/assets/placeholder-cover.jpg",
    description: "Gritty indie-rock anthem from The Basement Dry, bridging bedroom urgency with loud live-room energy.",
    streaming_links: {
      bandcamp: "https://tromagnonrecords.bandcamp.com/track/karam",
    },
    status: "published",
  },
];

export const FALLBACK_HERO: HeroBanner[] = [
  {
    id: "fallback-hero-satelit",
    title: "SATELIT — BOGOR ON WAX",
    subtitle: "Tromagnon Records × Loide Records · 12 Hometown Bands Pressed to Vinyl",
    image_url: "/assets/placeholder-cover.jpg",
    cta_text: "Explore Catalog",
    cta_link: "/releases",
    order: 1,
    is_active: true,
  },
];

export const FALLBACK_LIVE: LiveEvent[] = [
  {
    id: "fallback-live-1",
    artist_id: "fallback-artist-tbd",
    artist: FALLBACK_ARTISTS[5],
    event_date: "2026-10-16",
    city: "Jakarta",
    venue: "XYZ Stage · Synchronize Festival (SATELIT)",
    country: "Indonesia",
    ticket_url: "https://instagram.com/tromagnonrecords",
    status: "past",
  },
  {
    id: "fallback-live-2",
    artist_id: "fallback-artist-pineline",
    artist: FALLBACK_ARTISTS[0],
    event_date: "2026-11-22",
    city: "Bogor",
    venue: "Sera Coffee & Space (SWOON PLAZA #1)",
    country: "Indonesia",
    ticket_url: "https://instagram.com/tromagnonrecords",
    status: "past",
  },
];

export const FALLBACK_NEWS: News[] = [
  {
    id: "fallback-news-1",
    title: "SATELIT: 12 Bogor Bands on Vinyl",
    slug: "satelit-12-bogor-bands-on-vinyl",
    content:
      "Curated jointly by Tromagnon Records and Loide Records, SATELIT began as a collaborative live set at Synchronize Festival 2026 before evolving into a 12-band Bogor vinyl compilation.",
    cover_image_url: "/assets/placeholder-cover.jpg",
    author: "Tromagnon",
    status: "published",
    published_at: "2026-10-13T00:00:00Z",
  },
];
