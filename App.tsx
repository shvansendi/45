import React, { useState } from 'react';
import { Menu, Search, Mic, Video as VideoIcon, Bell, User, Home, MonitorPlay, History, Library, Compass } from 'lucide-react';
import { CATEGORIES, MOCK_VIDEOS } from './constants';
import { VideoCard } from './components/VideoCard';
import { VideoPlayer } from './components/VideoPlayer';
import { Video, ViewState } from './types';

function App() {
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const [activeTab, setActiveTab] = useState<ViewState>(ViewState.HOME);
  const [selectedCategory, setSelectedCategory] = useState("Tümü");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Filter videos based on category
  const filteredVideos = selectedCategory === "Tümü" 
    ? MOCK_VIDEOS 
    : MOCK_VIDEOS.filter(v => v.category === selectedCategory || v.category === "Tümü");

  const handleVideoClick = (video: Video) => {
    setActiveVideo(video);
  };

  const handleClosePlayer = () => {
    setActiveVideo(null);
  };

  const MobileBottomNav = () => (
    <div className="fixed bottom-0 left-0 w-full bg-yt-black border-t border-white/10 flex justify-around items-center h-12 pb-1 z-30 sm:hidden">
      <NavButton 
        icon={<Home size={22} />} 
        label="Ana Sayfa" 
        active={activeTab === ViewState.HOME} 
        onClick={() => { setActiveTab(ViewState.HOME); setActiveVideo(null); }} 
      />
      <NavButton 
        icon={<Compass size={22} />} 
        label="Shorts" 
        active={activeTab === ViewState.SHORTS} 
        onClick={() => setActiveTab(ViewState.SHORTS)} 
      />
      <div className="flex items-center justify-center -mt-2">
         <div className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center">
            <span className="text-xl font-light">+</span>
         </div>
      </div>
      <NavButton 
        icon={<MonitorPlay size={22} />} 
        label="Abonelikler" 
        active={activeTab === ViewState.SUBSCRIPTIONS} 
        onClick={() => setActiveTab(ViewState.SUBSCRIPTIONS)} 
      />
      <NavButton 
        icon={<Library size={22} />} 
        label="Kitaplık" 
        active={activeTab === ViewState.LIBRARY} 
        onClick={() => setActiveTab(ViewState.LIBRARY)} 
      />
    </div>
  );

  const Sidebar = () => (
    <div className={`hidden sm:flex flex-col bg-yt-black w-[72px] lg:w-60 h-full fixed left-0 top-14 overflow-y-auto z-20 hover:overflow-y-auto px-1 pb-4 transition-all duration-300 ${isSidebarOpen ? '' : 'lg:w-[72px]'}`}>
        <div className="flex flex-col w-full">
            <SidebarItem icon={<Home size={22} />} label="Ana Sayfa" active={activeTab === ViewState.HOME} onClick={() => { setActiveTab(ViewState.HOME); setActiveVideo(null); }} fullWidth={isSidebarOpen} />
            <SidebarItem icon={<Compass size={22} />} label="Shorts" active={activeTab === ViewState.SHORTS} onClick={() => setActiveTab(ViewState.SHORTS)} fullWidth={isSidebarOpen} />
            <SidebarItem icon={<MonitorPlay size={22} />} label="Abonelikler" active={activeTab === ViewState.SUBSCRIPTIONS} onClick={() => setActiveTab(ViewState.SUBSCRIPTIONS)} fullWidth={isSidebarOpen} />
            <hr className="border-white/10 my-3 mx-4" />
            <SidebarItem icon={<Library size={22} />} label="Kitaplık" active={activeTab === ViewState.LIBRARY} onClick={() => setActiveTab(ViewState.LIBRARY)} fullWidth={isSidebarOpen} />
            <SidebarItem icon={<History size={22} />} label="Geçmiş" onClick={() => {}} fullWidth={isSidebarOpen} />
        </div>
    </div>
  );

  // If a video is playing, show the player (overlay on mobile, full page route concept)
  // On Desktop, Youtube overlays the player but keeps the header.
  if (activeVideo) {
    return (
        <div className="bg-yt-black min-h-screen text-white flex flex-col">
            <Header onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />
             <div className="flex-1 mt-14">
                <VideoPlayer 
                  video={activeVideo} 
                  onClose={handleClosePlayer} 
                  onVideoSelect={handleVideoClick}
                />
             </div>
        </div>
    );
  }

  return (
    <div className="bg-yt-black min-h-screen text-white flex flex-col pb-16 sm:pb-0">
      
      {/* Header */}
      <Header onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />

      <div className="flex pt-14 h-[calc(100vh-56px)]">
        {/* Sidebar (Desktop) */}
        <Sidebar />

        {/* Main Content */}
        <div className={`flex-1 flex flex-col sm:ml-[72px] transition-all duration-300 ${isSidebarOpen ? 'lg:ml-60' : ''}`}>
          
          {/* Categories */}
          <div className="sticky top-14 z-10 bg-yt-black/95 backdrop-blur-sm w-full border-b border-white/5 pb-3 pt-3 px-4">
            <div className="flex gap-3 overflow-x-auto no-scrollbar">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors
                    ${selectedCategory === cat 
                      ? 'bg-white text-black' 
                      : 'bg-white/10 text-white hover:bg-white/20'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Video Grid */}
          <div className="flex-1 overflow-y-auto p-4 lg:p-6 no-scrollbar">
            {activeTab === ViewState.HOME ? (
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
               {filteredVideos.map(video => (
                 <VideoCard 
                   key={video.id} 
                   video={video} 
                   onClick={handleVideoClick} 
                 />
               ))}
             </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-yt-subtext">
                    <Library size={48} className="mb-4 opacity-50"/>
                    <h2 className="text-xl font-bold mb-2">Burası biraz boş görünüyor</h2>
                    <p>Bu bölüm demo amaçlıdır. İçerikler ana sayfada.</p>
                    <button 
                        onClick={() => setActiveTab(ViewState.HOME)}
                        className="mt-4 px-6 py-2 bg-blue-600 rounded-full text-white font-medium hover:bg-blue-500"
                    >
                        Ana Sayfaya Dön
                    </button>
                </div>
            )}
           
          </div>
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <MobileBottomNav />
    </div>
  );
}

/* Helper Components */

const Header = ({ onMenuClick }: { onMenuClick: () => void }) => (
  <header className="fixed top-0 left-0 right-0 h-14 bg-yt-black flex items-center justify-between px-4 z-40">
    <div className="flex items-center gap-4">
      <button onClick={onMenuClick} className="p-2 hover:bg-yt-hover rounded-full hidden sm:block">
        <Menu size={20} />
      </button>
      <div className="flex items-center gap-1 cursor-pointer" onClick={() => window.location.reload()}>
        <div className="bg-yt-red rounded-lg p-1">
             <VideoIcon size={16} fill="white" className="text-white"/>
        </div>
        <span className="font-bold text-lg tracking-tighter hidden xs:block">StreamTube</span>
      </div>
    </div>

    <div className="hidden sm:flex items-center flex-1 max-w-xl mx-4">
      <div className="flex w-full items-center">
        <input 
            type="text" 
            placeholder="Ara" 
            className="w-full bg-[#121212] border border-[#303030] rounded-l-full py-2 px-4 focus:outline-none focus:border-blue-500 ml-10 placeholder-gray-500"
        />
        <button className="bg-[#222] border border-l-0 border-[#303030] py-2 px-5 rounded-r-full hover:bg-[#303030]">
            <Search size={20} className="text-gray-400" />
        </button>
      </div>
      <button className="ml-4 p-2 bg-[#181818] rounded-full hover:bg-[#303030]">
        <Mic size={20} />
      </button>
    </div>

    <div className="flex items-center gap-2 sm:gap-4">
        <button className="sm:hidden p-2"><Search size={22} /></button>
        <button className="sm:hidden p-2"><Mic size={22} /></button>
        <button className="p-2 hover:bg-yt-hover rounded-full hidden sm:block"><VideoIcon size={22} /></button>
        <button className="p-2 hover:bg-yt-hover rounded-full"><Bell size={22} /></button>
        <button className="p-1 mx-1 hover:bg-yt-hover rounded-full bg-purple-700 w-8 h-8 flex items-center justify-center text-sm font-bold">
            U
        </button>
    </div>
  </header>
);

const NavButton = ({ icon, label, active, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-full h-full gap-1 pt-1 ${active ? 'text-white' : 'text-yt-subtext'}`}
  >
    {icon}
    <span className="text-[10px]">{label}</span>
  </button>
);

const SidebarItem = ({ icon, label, active, onClick, fullWidth }: any) => (
    <button 
        onClick={onClick}
        className={`flex items-center ${fullWidth ? 'flex-row gap-5 px-3' : 'flex-col gap-1 px-1'} w-full h-12 lg:h-10 hover:bg-yt-hover rounded-lg mb-1 transition-all
        ${active ? 'bg-yt-hover font-medium' : ''}
        `}
    >
        <div className={`${active ? 'text-white' : ''}`}>{icon}</div>
        <span className={`text-sm ${fullWidth ? '' : 'text-[10px] lg:text-sm lg:hidden'}`}>{label}</span>
        <span className={`text-sm hidden lg:block ${fullWidth ? '' : 'hidden'}`}>{label}</span>
    </button>
);

export default App;