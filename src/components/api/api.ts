import { useState, useEffect } from "react";

export interface ITunesOptions {
  media?: string;
  entity?: string;
  limit?: number;
}

export interface ITunesItem {
  trackId?: number;
  artistName?: string;
  trackName?: string;
  collectionName?: string;
  artworkUrl100?: string;
  previewUrl?: string;
  [key: string]: any;
}

export function useITunesSearch(
  query: string,
  options: ITunesOptions = {}
) {
  const [data, setData] = useState<ITunesItem[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const BASE_URL = "https://itunes.apple.com/search";

  useEffect(() => {
    if (!query) return;

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams({
          term: query,
          media: options.media ?? "music",
          entity: options.entity ?? "song",
          limit: String(options.limit ?? 20),
        });

        const response = await fetch(`${BASE_URL}?${params.toString()}`);
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const json = await response.json();
        setData(json.results);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [query, JSON.stringify(options)]);

  return { data, loading, error };
}
