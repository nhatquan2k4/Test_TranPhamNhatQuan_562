"use client";

import { forwardRef, type ReactNode } from "react";
import { Heart, MessageCircle, Pause, Play, Send } from "lucide-react";
import type { FeedVideo } from "@/types/video";

type VideoCardProps = {
  video: FeedVideo;
  isActive: boolean;
  isPaused: boolean;
  isLiked: boolean;
  likesCount: number;
  onLike: (id: string) => void;
  onTogglePlayback: (id: string) => void;
};

export const VideoCard = forwardRef<HTMLVideoElement, VideoCardProps>(
  function VideoCard(
    {
      video,
      isActive,
      isPaused,
      isLiked,
      likesCount,
      onLike,
      onTogglePlayback,
    },
    ref,
  ) {
    return (
      <article className="feed-item flex min-h-svh items-center justify-center px-0 py-0 sm:px-4 sm:py-5">
        <div className="video-frame relative isolate overflow-hidden bg-black shadow-2xl shadow-black/45 ring-1 ring-white/10">
          <video
            ref={ref}
            data-video-id={video.id}
            className="absolute inset-0 h-full w-full cursor-pointer object-cover"
            src={video.videoUrl}
            muted
            loop
            playsInline
            preload={isActive ? "auto" : "metadata"}
            onClick={() => onTogglePlayback(video.id)}
            aria-label={`Video của ${video.authorName}`}
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/86 via-black/30 to-transparent" />

          <div className="pointer-events-none absolute inset-0 grid place-items-center">
            <div
              className={`grid size-16 place-items-center rounded-full bg-black/34 text-white backdrop-blur-sm transition duration-200 ${
                isPaused ? "scale-100 opacity-100" : "scale-90 opacity-0"
              }`}
              aria-hidden="true"
            >
              {isPaused ? (
                <Play className="ml-1 size-8 fill-white" strokeWidth={2.2} />
              ) : (
                <Pause className="size-8" strokeWidth={2.2} />
              )}
            </div>
          </div>

          <div className="absolute bottom-24 left-4 right-24 animate-soft-enter sm:bottom-6 sm:left-5">
            <p className="mb-2 text-base font-semibold leading-tight text-white">
              @{video.authorName}
            </p>
            <p className="line-clamp-3 text-sm leading-5 text-white/88">
              {video.description}
            </p>
          </div>

          <div className="absolute bottom-24 right-3 flex flex-col items-center gap-4 sm:bottom-7 sm:right-4">
            <ActionButton
              label={isLiked ? "Bỏ thích" : "Thích"}
              value={formatCount(likesCount)}
              active={isLiked}
              onClick={() => onLike(video.id)}
            >
              <Heart
                className={`size-7 transition ${
                  isLiked ? "animate-like-pop fill-red-500 text-red-500" : ""
                }`}
                strokeWidth={2.2}
              />
            </ActionButton>

            <ActionButton label="Bình luận" value="128">
              <MessageCircle className="size-7" strokeWidth={2.2} />
            </ActionButton>

            <ActionButton label="Chia sẻ" value="Share">
              <Send className="size-7" strokeWidth={2.2} />
            </ActionButton>
          </div>
        </div>
      </article>
    );
  },
);

type ActionButtonProps = {
  label: string;
  value: string;
  active?: boolean;
  onClick?: () => void;
  children: ReactNode;
};

function ActionButton({
  label,
  value,
  active = false,
  onClick,
  children,
}: ActionButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      onClick={(event) => {
        event.stopPropagation();
        onClick?.();
      }}
      className="group flex w-14 flex-col items-center gap-1 rounded-lg text-center text-xs font-semibold text-white outline-none transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80"
    >
      <span className="grid size-12 place-items-center rounded-full bg-black/34 backdrop-blur-md transition group-hover:bg-white/18">
        {children}
      </span>
      <span className="max-w-full truncate drop-shadow">{value}</span>
    </button>
  );
}

function formatCount(count: number) {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(count);
}
