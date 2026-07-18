import useSWR from 'swr';
import { api } from '@/lib/api';

const fetcher = (url) => api.get(url);

export function useExperts(sport) {
  const queryParams = new URLSearchParams();
  if (sport) queryParams.append('sport', sport);

  const queryString = queryParams.toString();
  const url = queryString ? `/experts?${queryString}` : '/experts';

  const { data, error, isLoading } = useSWR(url, fetcher);

  return {
    experts: data,
    isLoading,
    error,
  };
}
