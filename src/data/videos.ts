import type { FeedVideo } from "@/types/video";

export const videos: FeedVideo[] = [
  {
    id: "big-buck-bunny",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    authorName: "Blender Studio",
    description: "Short animation clip with a bright outdoor scene.",
    likesCount: 1280,
  },
  {
    id: "friday",
    videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4",
    authorName: "MDN Video",
    description: "A calm nature moment for testing smooth playback.",
    likesCount: 846,
  },
  {
    id: "sintel",
    videoUrl: "https://media.w3.org/2010/05/sintel/trailer.mp4",
    authorName: "Sintel",
    description: "Trailer sample with cinematic framing and movement.",
    likesCount: 2350,
  },
];
