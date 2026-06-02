import { AppNavigation } from "@/components/AppNavigation";
import { VideoFeed } from "@/components/VideoFeed";
import { videos } from "@/data/videos";

export default function Home() {
  return (
    <main className="min-h-svh bg-[#0d0f14] text-white">
      <AppNavigation />
      <VideoFeed videos={videos} />
    </main>
  );
}
