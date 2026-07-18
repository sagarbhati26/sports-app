import useSWR from 'swr';
import { api } from '@/lib/api';

const fetcher = (url) => api.get(url);

export function useReviews() {
  const { data, error, isLoading } = useSWR('/reviews', fetcher);

  return {
    reviews: data,
    isLoading,
    error,
  };
}
