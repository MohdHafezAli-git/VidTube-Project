function VideoCardSkeleton() {
  return (
    <div className="animate-pulse">

      {/* Thumbnail Skeleton */}
      <div className="aspect-video w-full rounded-xl bg-[#272727]" />

      {/* Video Details */}
      <div className="flex gap-3 mt-4">

        {/* Avatar */}
        <div className="h-10 w-10 shrink-0 rounded-full bg-[#272727]" />

        <div className="flex-1 space-y-3">

          {/* Title */}
          <div className="h-4 w-3/4 rounded bg-[#272727]" />

          {/* Channel Name */}
          <div className="h-3 w-1/2 rounded bg-[#272727]" />

          {/* Views */}
          <div className="h-3 w-1/3 rounded bg-[#272727]" />

        </div>

      </div>

    </div>
  );
}

export default VideoCardSkeleton;