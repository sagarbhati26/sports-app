import useSWR from 'swr';
import { api } from '@/lib/api';

const fetcher = (url) => api.get(url);

export function useOdds(sport, date) {
  const queryParams = new URLSearchParams();
  if (sport) queryParams.append('sport', sport);
  if (date) queryParams.append('date', date);

  const queryString = queryParams.toString();
  const url = queryString ? `/odds?${queryString}` : '/odds';

  const { data, error, isLoading } = useSWR(url, fetcher);

  return {
    odds: data,
    isLoading,
    error,
  };
}

export function useGameOdds(gameId) {
  const { data, error, isLoading } = useSWR(gameId ? `/games/${gameId}/odds` : null, fetcher);

  return {
    odds: data,
    isLoading,
    error,
  };
}
