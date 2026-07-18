import useSWR from 'swr';
import { api } from '@/lib/api';

const fetcher = (url) => api.get(url);

export function usePicks(sport, date) {
  const queryParams = new URLSearchParams();
  if (sport) queryParams.append('sport', sport);
  if (date) queryParams.append('date', date);

  const queryString = queryParams.toString();
  const url = queryString ? `/picks?${queryString}` : '/picks';

  const { data, error, isLoading } = useSWR(url, fetcher);

  return {
    picks: data,
    isLoading,
    error,
  };
}
