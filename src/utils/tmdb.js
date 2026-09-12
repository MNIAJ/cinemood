import axios from 'axios';

// Users provide their own TMDB API key via an environment variable.
// Get one free at: https://www.themoviedb.org/settings/api
const TMDB_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

// True whenever no key has been configured at all — lets the UI show a
// clear setup message before ever making a network request.
export const isApiKeyMissing = !TMDB_KEY || TMDB_KEY.trim() === '';

export const IMG_BASE = 'https://image.tmdb.org/t/p';
export const imgUrl = (path, size = 'w500') => path ? `${IMG_BASE}/${size}${path}` : null;
export const backdropUrl = (path) => path ? `${IMG_BASE}/original${path}` : null;

/**
 * Thrown for any error the UI should treat as "TMDB isn't configured
 * correctly" rather than a generic network failure — so the app can show
 * a helpful setup message instead of a blank/broken screen.
 */
export class ApiConfigError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ApiConfigError';
    this.isConfigError = true;
  }
}

const tmdb = axios.create({
  baseURL: BASE_URL,
  params: { api_key: TMDB_KEY, language: 'en-US' },
});

tmdb.interceptors.request.use((config) => {
  if (isApiKeyMissing) {
    // Fail fast, before hitting the network, with a clear reason.
    return Promise.reject(
      new ApiConfigError('Missing TMDB API key. Add VITE_TMDB_API_KEY to your .env file.')
    );
  }
  return config;
});

tmdb.interceptors.response.use(
  (response) => response,
  (error) => {
    // TMDB returns HTTP 401 with status_code 7 for an invalid/revoked key.
    const status = error.response?.status;
    const tmdbStatusCode = error.response?.data?.status_code;
    if (status === 401 || tmdbStatusCode === 7) {
      return Promise.reject(
        new ApiConfigError('Your TMDB API key was rejected. Double-check VITE_TMDB_API_KEY in your .env file.')
      );
    }
    return Promise.reject(error);
  }
);

export const api = {
  trending: (timeWindow = 'week') => tmdb.get(`/trending/movie/${timeWindow}`),
  popular: (page = 1) => tmdb.get('/movie/popular', { params: { page } }),
  topRated: (page = 1) => tmdb.get('/movie/top_rated', { params: { page } }),
  upcoming: () => tmdb.get('/movie/upcoming'),
  details: (id) => tmdb.get(`/movie/${id}`, { params: { append_to_response: 'credits,similar,videos' } }),
  search: (query, page = 1) => tmdb.get('/search/movie', { params: { query, page } }),
  discover: (params) => tmdb.get('/discover/movie', { params }),
  genres: () => tmdb.get('/genre/movie/list'),
};

// Mood → TMDB discover parameters mapping
export const MOOD_MAP = {
  happy: {
    label: 'Happy',
    emoji: '😊',
    color: '#F5C842',
    glow: 'rgba(245, 200, 66, 0.25)',
    description: 'Feel-good films that lift your spirits',
    params: { with_genres: '35,10751', 'vote_average.gte': 6.5, sort_by: 'popularity.desc' },
  },
  sad: {
    label: 'Sad',
    emoji: '😢',
    color: '#6B9FD4',
    glow: 'rgba(107, 159, 212, 0.25)',
    description: 'Emotional stories for when you need to feel something',
    params: { with_genres: '18', 'vote_average.gte': 7.0, sort_by: 'vote_average.desc' },
  },
  motivated: {
    label: 'Motivated',
    emoji: '🔥',
    color: '#FF6B35',
    glow: 'rgba(255, 107, 53, 0.25)',
    description: 'Films that will make you want to conquer the world',
    params: { with_genres: '18,36', with_keywords: '9715|818', sort_by: 'popularity.desc' },
  },
  romantic: {
    label: 'Romantic',
    emoji: '❤️',
    color: '#E8637A',
    glow: 'rgba(232, 99, 122, 0.25)',
    description: 'Love stories that sweep you off your feet',
    params: { with_genres: '10749', 'vote_average.gte': 6.5, sort_by: 'popularity.desc' },
  },
  mindbending: {
    label: 'Mind-Bending',
    emoji: '🤯',
    color: '#A855F7',
    glow: 'rgba(168, 85, 247, 0.25)',
    description: 'Reality-twisting films that challenge everything',
    params: { with_genres: '878,9648,53', 'vote_average.gte': 7.0, sort_by: 'vote_average.desc' },
  },
  relaxed: {
    label: 'Relaxed',
    emoji: '😴',
    color: '#52BF8C',
    glow: 'rgba(82, 191, 140, 0.25)',
    description: 'Easy watches for a calm, cozy evening',
    params: { with_genres: '35,12,16', 'runtime.lte': 110, sort_by: 'popularity.desc' },
  },
  horror: {
    label: 'Horror Night',
    emoji: '👻',
    color: '#8B4513',
    glow: 'rgba(139, 69, 19, 0.3)',
    description: 'Spine-chilling stories for the brave',
    params: { with_genres: '27', 'vote_average.gte': 6.5, sort_by: 'popularity.desc' },
  },
  friends: {
    label: 'With Friends',
    emoji: '🎉',
    color: '#F59E0B',
    glow: 'rgba(245, 158, 11, 0.25)',
    description: 'Movies everyone will enjoy together',
    params: { with_genres: '28,35,12', 'vote_average.gte': 6.5, sort_by: 'popularity.desc' },
  },
  family: {
    label: 'Family Time',
    emoji: '🏠',
    color: '#34D399',
    glow: 'rgba(52, 211, 153, 0.25)',
    description: 'Heartwarming stories for the whole family',
    params: { with_genres: '10751,16', 'vote_average.gte': 6.5, sort_by: 'popularity.desc' },
  },
};

export const CONTEXT_MAP = {
  alone: { label: 'Watching Alone', icon: '🎧', bonus: { mindbending: 0.3, sad: 0.2 } },
  friends: { label: 'With Friends', icon: '👥', bonus: { friends: 0.4, happy: 0.2 } },
  date: { label: 'Date Night', icon: '🕯️', bonus: { romantic: 0.5 } },
  family: { label: 'Family Night', icon: '🏡', bonus: { family: 0.5 } },
  shortwatch: { label: 'Short Watch', icon: '⏱️', runtimeMax: 100 },
  epic: { label: 'Long Epic', icon: '🎬', runtimeMin: 150 },
};

export const COLLECTIONS = [
  { id: 'scifi', label: 'Best Sci-Fi', emoji: '🚀', params: { with_genres: '878', 'vote_average.gte': 7.5, sort_by: 'vote_average.desc' } },
  { id: 'emotional', label: 'Emotional Masterpieces', emoji: '💧', params: { with_genres: '18', 'vote_average.gte': 8.0, sort_by: 'vote_average.desc' } },
  { id: 'underrated', label: 'Underrated Gems', emoji: '💎', params: { 'vote_average.gte': 7.5, 'vote_count.lte': 5000, sort_by: 'vote_average.desc' } },
  { id: 'weekend', label: 'Weekend Binge', emoji: '🍿', params: { with_genres: '28,12,878', 'vote_average.gte': 7.0, sort_by: 'popularity.desc' } },
];
