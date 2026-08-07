export interface VideoItem {
  id: string;
  title: string;
  videoId: string;
  category: "short" | "long";
  tags?: string[];
  description?: string;
}

// ─── YouTube Data API v3 ──────────────────────────────────────────────────────
// Replace YOUTUBE_API_KEY in .env.local when ready.
// Replace playlist IDs with Satyam's real YouTube playlist IDs.

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;

interface PlaylistItemResponse {
  items: {
    snippet: {
      resourceId: { videoId: string };
      title: string;
      description: string;
      thumbnails: { high: { url: string } };
    };
  }[];
}

export async function getPlaylistVideos(
  playlistId: string,
  category: "short" | "long",
  maxResults = 20
): Promise<VideoItem[]> {
  if (!YOUTUBE_API_KEY) {
    // Fall back to placeholder data when no API key is configured
    console.warn("[youtube.ts] No YOUTUBE_API_KEY set — using placeholder data");
    return [];
  }

  try {
    const url = new URL(
      "https://www.googleapis.com/youtube/v3/playlistItems"
    );
    url.searchParams.set("part", "snippet");
    url.searchParams.set("playlistId", playlistId);
    url.searchParams.set("maxResults", String(maxResults));
    url.searchParams.set("key", YOUTUBE_API_KEY);

    const res = await fetch(url.toString(), {
      next: { revalidate: 21600 }, // ISR: revalidate every 6 hours
    });

    if (!res.ok) throw new Error(`YouTube API error: ${res.status}`);

    const data: PlaylistItemResponse = await res.json();

    return data.items.map((item, i) => ({
      id: `${category}-${i}`,
      title: item.snippet.title,
      videoId: item.snippet.resourceId.videoId,
      category,
      description: item.snippet.description,
    }));
  } catch (err) {
    console.error("[youtube.ts] Failed to fetch playlist:", err);
    return [];
  }
}
