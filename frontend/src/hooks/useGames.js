import useSWR from 'swr';
import { api } from '@/lib/api';

const fetcher = (url) => api.get(url);

export function useGames(sport, date, status) {
  const queryParams = new URLSearchParams();
  if (sport) queryParams.append('sport', sport);
  if (date) queryParams.append('date', date);
  if (status) queryParams.append('status', status);

  const queryString = queryParams.toString();
  const url = queryString ? `/games?${queryString}` : '/games';

  const { data, error, isLoading } = useSWR(url, fetcher);

  return {
    games: data,
    isLoading,
    error,
  };
}
