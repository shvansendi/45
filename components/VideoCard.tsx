import React from 'react';
import { Video } from '../types';
import { MoreVertical } from 'lucide-react';

interface VideoCardProps {
  video: Video;
  onClick: (video: Video) => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({ video, onClick }) => {
  return (
    <div 
      className="flex flex-col gap-3 cursor-pointer group mb-6 sm:mb-8" 
      onClick={() => onClick(video)}
    >
      {/* Thumbnail Container */}
      <div className="relative w-full aspect-video rounded-none sm:rounded-xl overflow-hidden bg-yt-hover">
        <img 
          src={video.thumbnail} 
          alt={video.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded font-medium">
          {video.duration}
        </div>
      </div>

      {/* Info Area */}
      <div className="flex gap-3 px-3 sm:px-0">
        <img 
          src={video.channelAvatar} 
          alt={video.channelName} 
          className="w-9 h-9 rounded-full object-cover mt-1"
        />
        <div className="flex-1 flex flex-col">
          <h3 className="text-white text-sm sm:text-base font-semibold line-clamp-2 leading-tight mb-1">
            {video.title}
          </h3>
          <div className="text-yt-subtext text-xs sm:text-sm">
            <p>{video.channelName}</p>
            <p>{video.views} görüntüleme • {video.timestamp}</p>
          </div>
        </div>
        <button className="text-white h-full pt-1" aria-label="More options">
            <MoreVertical size={20} />
        </button>
      </div>
    </div>
  );
};