import { tutorApi } from '../api/tutorApi';
import { useAsync } from './useAsync';

let cache = null;
export function useMeta() {
  return useAsync(async () => {
    if (!cache) cache = await tutorApi.meta();
    return cache;
  }, []);
}
