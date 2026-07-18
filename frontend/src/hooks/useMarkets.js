import useSWR from 'swr';
import { api } from '@/lib/api';

const fetcher = (url) => api.get(url);

export function useMarkets(sport) {
  const queryParams = new URLSearchParams();
  if (sport) queryParams.append('sport', sport);

  const queryString = queryParams.toString();
  const url = queryString ? `/markets?${queryString}` : '/markets';

  const { data, error, isLoading } = useSWR(url, fetcher);

  return {
    markets: data,
    isLoading,
    error,
  };
}
