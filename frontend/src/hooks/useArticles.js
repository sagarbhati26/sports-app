import useSWR from 'swr';
import { api } from '@/lib/api';

const fetcher = (url) => api.get(url);

export function useArticles(sport, limit) {
  const queryParams = new URLSearchParams();
  if (sport) queryParams.append('sport', sport);
  if (limit) queryParams.append('limit', limit);

  const queryString = queryParams.toString();
  const url = queryString ? `/articles?${queryString}` : '/articles';

  const { data, error, isLoading } = useSWR(url, fetcher);

  return {
    articles: data,
    isLoading,
    error,
  };
}
