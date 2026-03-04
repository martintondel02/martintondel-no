import { Grid, Heart, User, Settings as SettingsIcon } from "lucide-react";

const posts = [
  { id: 1, type: 'image', url: '/profile.webp', likes: '1.2k', comments: '48' },
  { id: 2, type: 'project', title: 'orgmanager.space', color: 'bg-cyan-500/20', desc: 'Infrastructure Architecture' },
  { id: 7, type: 'project', title: 'AskIt', color: 'bg-amber-500/20', desc: 'Classroom Q&A' },
  { id: 3, type: 'project', title: 'autodash', color: 'bg-violet-500/20', desc: 'IoT Safety Platform' },
  { id: 4, type: 'hobby', title: 'Star Citizen', color: 'bg-amber-500/20', desc: 'Fleet Logistics' },
  { id: 5, type: 'hobby', title: '3D Printing', color: 'bg-emerald-500/20', desc: 'Rapid Prototyping' },
  { id: 6, type: 'location', title: 'Melhus, NO', color: 'bg-blue-500/20', desc: 'Strategic HQ' },
];

export const InstagramApp = () => {
  return (
    <div className="bg-black text-white min-h-full -mx-6 -mt-8 pb-12">
      {/* Disclaimer Banner */}
      <div className="bg-blue-600 px-4 py-2 text-[9px] font-black uppercase tracking-[0.2em] text-center sticky top-0 z-30">
        Development_UI_Clone • Portfolio_Representation
      </div>

      {/* IG Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 sticky top-0 bg-black z-20">
        <h2 className="font-bold text-lg">martintondel</h2>
        <div className="flex gap-4">
          <SettingsIcon className="w-6 h-6" />
        </div>
      </div>

      {/* Profile Info */}
      <div className="px-4 py-6 space-y-6">
        <div className="flex items-center gap-8">
          <div className="w-20 h-20 rounded-full p-1 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600">
            <div className="w-full h-full rounded-full border-2 border-black overflow-hidden">
              <img src="/profile.webp" className="w-full h-full object-cover" alt="Profile" />
            </div>
          </div>
          <div className="flex-1 flex justify-around text-center">
            <div>
              <p className="font-black text-sm">6</p>
              <p className="text-[10px] text-white/50">Posts</p>
            </div>
            <div>
              <p className="font-black text-sm">2.4k</p>
              <p className="text-[10px] text-white/50">Followers</p>
            </div>
            <div>
              <p className="font-black text-sm">482</p>
              <p className="text-[10px] text-white/50">Following</p>
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <p className="font-bold text-sm">Martin Tøndel</p>
          <p className="text-xs text-white/60">Digital Architect | Fullstack Hybrid</p>
          <p className="text-xs">Building systems at <span className="text-blue-400">@MTENK</span></p>
        </div>

        <div className="flex gap-2">
          <button className="flex-1 py-2 bg-white/10 rounded-lg text-xs font-bold hover:bg-white/20 transition-colors">Edit Profile</button>
          <button className="flex-1 py-2 bg-white/10 rounded-lg text-xs font-bold hover:bg-white/20 transition-colors">Share Profile</button>
        </div>
      </div>

      {/* Stories */}
      <div className="flex gap-4 px-4 overflow-x-auto pb-6 scrollbar-hide">
        {['MTENK', 'Projects', 'Outdoors', 'Hardware', 'Gaming'].map(story => (
          <div key={story} className="flex flex-col items-center gap-1 flex-shrink-0">
            <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center p-1 bg-white/5">
              <div className="w-full h-full rounded-full bg-white/10 flex items-center justify-center text-[10px] font-black uppercase tracking-tighter">{story[0]}</div>
            </div>
            <span className="text-[9px] text-white/60">{story}</span>
          </div>
        ))}
      </div>

      {/* Grid Toggle */}
      <div className="flex border-t border-white/10">
        <div className="flex-1 flex justify-center py-3 border-b-2 border-white">
          <Grid className="w-5 h-5" />
        </div>
        <div className="flex-1 flex justify-center py-3 opacity-30">
          <User className="w-5 h-5" />
        </div>
      </div>

      {/* Post Grid */}
      <div className="grid grid-cols-3 gap-0.5 mt-0.5">
        {posts.map(post => (
          <div key={post.id} className="aspect-square relative group bg-white/5 overflow-hidden">
            {post.type === 'image' ? (
              <img src={post.url} className="w-full h-full object-cover" alt="" />
            ) : (
              <div className={`w-full h-full ${post.color} flex flex-col items-center justify-center p-2 text-center`}>
                <p className="text-[8px] font-black uppercase tracking-widest opacity-40">{post.type}</p>
                <p className="text-[9px] font-bold leading-tight">{post.title}</p>
              </div>
            )}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
              <div className="flex items-center gap-1">
                <Heart className="w-3 h-3 fill-white" />
                <span className="text-[9px] font-bold">{post.likes}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
