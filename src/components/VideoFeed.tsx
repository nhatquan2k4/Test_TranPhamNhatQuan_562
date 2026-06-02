"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { VideoCard } from "@/components/VideoCard";
import type { FeedVideo } from "@/types/video";

type VideoFeedProps = {
  videos: FeedVideo[];
};

export function VideoFeed({ videos }: VideoFeedProps) {
  const videoRefs = useRef(new Map<string, HTMLVideoElement>());
  const manuallyPausedIds = useRef(new Set<string>());
  const [activeVideoId, setActiveVideoId] = useState(videos[0]?.id ?? "");
  const [pausedVideoIds, setPausedVideoIds] = useState<Set<string>>(new Set());
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());

  const setVideoRef = useCallback(
    (id: string) => (node: HTMLVideoElement | null) => {
      if (node) {
        videoRefs.current.set(id, node);
        return;
      }

      videoRefs.current.delete(id);
    },
    [],
  );

  const markPaused = useCallback((id: string, isPaused: boolean) => {
    setPausedVideoIds((currentIds) => {
      const nextIds = new Set(currentIds);

      if (isPaused) {
        nextIds.add(id);
      } else {
        nextIds.delete(id);
      }

      return nextIds;
    });
  }, []);

  const playVideo = useCallback(
    (id: string) => {
      const video = videoRefs.current.get(id);

      if (!video) {
        return;
      }

      manuallyPausedIds.current.delete(id);
      markPaused(id, false);
      setActiveVideoId(id);
      void video.play().catch(() => {
        markPaused(id, true);
      });
    },
    [markPaused],
  );

  const pauseVideo = useCallback(
    (id: string, manual = false) => {
      const video = videoRefs.current.get(id);

      if (!video) {
        return;
      }

      if (manual) {
        manuallyPausedIds.current.add(id);
      }

      video.pause();
      markPaused(id, true);
    },
    [markPaused],
  );

  const togglePlayback = useCallback(
    (id: string) => {
      const video = videoRefs.current.get(id);

      if (!video) {
        return;
      }

      if (video.paused) {
        playVideo(id);
      } else {
        pauseVideo(id, true);
      }
    },
    [pauseVideo, playVideo],
  );

  const toggleLike = useCallback((id: string) => {
    setLikedIds((currentIds) => {
      const isLiked = currentIds.has(id);
      const nextIds = new Set(currentIds);

      if (isLiked) {
        nextIds.delete(id);
      } else {
        nextIds.add(id);
      }

      return nextIds;
    });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          const id = video.dataset.videoId;

          if (!id) {
            return;
          }

          if (entry.isIntersecting && entry.intersectionRatio >= 0.65) {
            setActiveVideoId(id);

            videoRefs.current.forEach((candidate, candidateId) => {
              if (candidateId !== id) {
                candidate.pause();
                markPaused(candidateId, true);
              }
            });

            if (!manuallyPausedIds.current.has(id)) {
              markPaused(id, false);
              void video.play().catch(() => {
                markPaused(id, true);
              });
            }

            return;
          }

          if (entry.intersectionRatio < 0.35) {
            video.pause();
            markPaused(id, true);
          }
        });
      },
      {
        root: null,
        threshold: [0, 0.35, 0.65, 1],
      },
    );

    videoRefs.current.forEach((video) => observer.observe(video));

    return () => observer.disconnect();
  }, [markPaused, videos]);

  return (
    <section
      aria-label="Danh sách video"
      className="feed-scroll h-svh overflow-y-auto md:pl-20 lg:pl-60"
    >
      {videos.map((video) => (
        <VideoCard
          key={video.id}
          ref={setVideoRef(video.id)}
          video={video}
          isActive={activeVideoId === video.id}
          isPaused={pausedVideoIds.has(video.id)}
          isLiked={likedIds.has(video.id)}
          likesCount={video.likesCount + (likedIds.has(video.id) ? 1 : 0)}
          onLike={toggleLike}
          onTogglePlayback={togglePlayback}
        />
      ))}
    </section>
  );
}
