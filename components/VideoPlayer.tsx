import React, { useEffect, useState } from 'react';
import { Video, VideoInsight } from '../types';
import { generateVideoInsights } from '../services/geminiService';
import { ThumbsUp, ThumbsDown, Share2, Download, Scissors, MoreHorizontal, Sparkles, X } from 'lucide-react';
import { VideoCard } from './VideoCard';
import { MOCK_VIDEOS } from '../constants';

interface VideoPlayerProps {
  video: Video;
  onClose: () => void;
  onVideoSelect: (video: Video) => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ video, onClose, onVideoSelect }) => {
  const [insight, setInsight] = useState<VideoInsight | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);

  useEffect(() => {
    // Reset insight when video changes
    setInsight(null);
    setLoadingInsight(true);
    
    // Simulate loading a real video player scroll reset
    window.scrollTo(0, 0);

    const fetchInsights = async () => {
      try {
        const result = await generateVideoInsights(video.title, video.description);
        setInsight(result);
      } finally {
        setLoadingInsight(false);
      }
    };

    fetchInsights();
  }, [video]);

  // Suggested videos (filter out current)
  const suggestedVideos = MOCK_VIDEOS.filter(v => v.id !== video.id);

  return (
    <div className="flex flex-col lg:flex-row w-full h-full bg-yt-black animate-in fade-in duration-300">
      
      {/* Primary Column (Player + Info) */}
      <div className="flex-1 lg:overflow-y-auto no-scrollbar pb-24 lg:pb-0">
        
        {/* Sticky Player Container */}
        <div className="sticky top-0 z-20 w-full aspect-video bg-black">
             {/* Fake Player UI */}
            <div className="w-full h-full relative group">
                <img src={video.thumbnail} className="w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-black/50 border-2 border-white flex items-center justify-center pl-1">
                        <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[20px] border-l-white border-b-[10px] border-b-transparent"></div>
                    </div>
                </div>
                 {/* Mobile Close Button Overlay */}
                 <button 
                  onClick={onClose}
                  className="absolute top-2 left-2 p-2 bg-black/40 rounded-full lg:hidden text-white"
                >
                  <X size={20} />
                </button>
            </div>
        </div>

        {/* Video Details */}
        <div className="p-3 sm:p-5">
          <h1 className="text-lg sm:text-xl font-bold text-yt-text leading-snug">
            {video.title}
          </h1>

          {/* Action Buttons ScrollView */}
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-3">
             <div className="flex items-center gap-2">
                <img src={video.channelAvatar} className="w-9 h-9 rounded-full" />
                <div>
                   <h3 className="font-semibold text-sm">{video.channelName}</h3>
                   <span className="text-xs text-yt-subtext">250B abone</span>
                </div>
                <button className="ml-2 bg-white text-black px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-gray-200">
                    Abone Ol
                </button>
             </div>

             <div className="flex-1"></div> {/* Spacer */}
             
             {/* Actions */}
             <div className="flex gap-2 text-sm font-medium">
                <div className="flex items-center bg-yt-hover rounded-full h-9">
                    <button className="flex items-center gap-2 px-4 hover:bg-gray-600 rounded-l-full h-full border-r border-gray-600">
                        <ThumbsUp size={18} /> 
                        <span>12B</span>
                    </button>
                    <button className="px-3 hover:bg-gray-600 rounded-r-full h-full">
                        <ThumbsDown size={18} />
                    </button>
                </div>
                <button className="flex items-center gap-2 bg-yt-hover px-4 rounded-full h-9 hover:bg-gray-600">
                    <Share2 size={18} /> <span>Paylaş</span>
                </button>
                <button className="hidden sm:flex items-center gap-2 bg-yt-hover px-4 rounded-full h-9 hover:bg-gray-600">
                    <Download size={18} /> <span>İndir</span>
                </button>
                <button className="hidden sm:flex items-center gap-2 bg-yt-hover px-4 rounded-full h-9 hover:bg-gray-600">
                    <Scissors size={18} /> <span>Klip</span>
                </button>
             </div>
          </div>

          {/* AI Insights Section */}
          <div className="bg-yt-hover/50 rounded-xl p-3 mt-2 text-sm border border-white/5 relative overflow-hidden">
             {loadingInsight ? (
                 <div className="flex items-center gap-2 text-yt-subtext animate-pulse">
                    <Sparkles size={16} className="text-blue-400" />
                    <span>Gemini analizi hazırlanıyor...</span>
                 </div>
             ) : insight ? (
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 w-fit">
                        <Sparkles size={16} className="text-blue-400" />
                        <span>Yapay Zeka Özeti</span>
                    </div>
                    <p className="text-yt-text">{insight.summary}</p>
                    <div className="flex flex-wrap gap-2 mt-1">
                        <span className="bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded text-xs">
                            {insight.sentiment}
                        </span>
                        {insight.tags.map((tag, idx) => (
                             <span key={idx} className="text-yt-subtext text-xs">#{tag}</span>
                        ))}
                    </div>
                </div>
             ) : (
                <p className="text-yt-subtext">Özet yüklenemedi.</p>
             )}
          </div>

          {/* Description Snippet */}
          <div className="bg-yt-hover rounded-xl p-3 mt-4 text-sm cursor-pointer hover:bg-gray-700 transition-colors">
            <p className="font-bold mb-1">{video.views} görüntüleme • {video.timestamp}</p>
            <p className="text-yt-text line-clamp-3">
                {video.description}
            </p>
            <span className="font-semibold mt-1 inline-block">daha fazla</span>
          </div>

        </div>
      </div>

      {/* Secondary Column (Suggested Videos) */}
      <div className="lg:w-[400px] lg:p-4 pb-20 lg:pb-0 px-3">
          <h2 className="hidden lg:block text-lg font-bold mb-4">Sıradaki</h2>
          {suggestedVideos.map((v) => (
              <div key={v.id} className="mb-3 lg:mb-2" onClick={() => onVideoSelect(v)}>
                  {/* Mobile uses full card, Desktop uses compact horizontal card */}
                  <div className="lg:hidden">
                       <VideoCard video={v} onClick={onVideoSelect} />
                  </div>
                  <div className="hidden lg:flex gap-2 cursor-pointer group">
                      <div className="relative w-40 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                        <img src={v.thumbnail} className="w-full h-full object-cover" />
                        <span className="absolute bottom-1 right-1 bg-black/80 text-xs px-1 rounded text-white">{v.duration}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                          <h4 className="text-sm font-semibold line-clamp-2 leading-tight group-hover:text-white/90">{v.title}</h4>
                          <p className="text-xs text-yt-subtext">{v.channelName}</p>
                          <p className="text-xs text-yt-subtext">{v.views} • {v.timestamp}</p>
                      </div>
                  </div>
              </div>
          ))}
      </div>
    </div>
  );
};