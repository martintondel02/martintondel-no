import { MessageCircle, Repeat2, Heart, Share, Verified, MapPin, Link as LinkIcon, Calendar } from "lucide-react";

const tweets = [
  {
    id: 4,
    content: "Helping students find their voice with AskIt. Anonymity in the classroom isn't just a feature—it's a gateway to better learning. ask-it.no 🎓✨",
    time: "3h",
    likes: "312",
    retweets: "56"
  },
  {
    id: 1,
    content: "Just deployed the new governance protocols for orgmanager.space. Fleet logistics has never been this smooth. #StarCitizen #SaaS",
    time: "2h",
    likes: "142",
    retweets: "24"
  },
  {
    id: 2,
    content: "autodash is officially in beta. Crowdsourcing road safety data to help everyone navigate Melhus and beyond more safely. 🚗💨",
    time: "5h",
    likes: "89",
    retweets: "12"
  },
  {
    id: 3,
    content: "Hybrid development is the future. Custom precision where it matters, low-code speed where it counts. Time-to-market optimized. ⚡",
    time: "1d",
    likes: "256",
    retweets: "45"
  }
];

export const TwitterApp = () => {
  return (
    <div className="bg-black text-white min-h-full -mx-6 -mt-8 pb-12">
      {/* Disclaimer Banner */}
      <div className="bg-blue-600 px-4 py-2 text-[9px] font-black uppercase tracking-[0.2em] text-center sticky top-0 z-30">
        Non-Official_UI_Clone • Interface_Portfolio
      </div>

      {/* Header */}
      <div className="h-32 bg-zinc-800 relative">
        <div className="absolute -bottom-12 left-4 w-24 h-24 rounded-full border-4 border-black overflow-hidden bg-zinc-900">
          <img src="/profile.webp" className="w-full h-full object-cover" alt="" />
        </div>
      </div>

      <div className="flex justify-end p-4">
        <button className="px-4 py-1.5 border border-white/30 rounded-full text-sm font-bold hover:bg-white/10 transition-colors">Edit profile</button>
      </div>

      {/* Profile Bio */}
      <div className="px-4 mt-2 space-y-3">
        <div>
          <h2 className="text-xl font-black flex items-center gap-1 leading-none">
            Martin Tøndel <Verified className="w-4 h-4 text-blue-400 fill-current" />
          </h2>
          <p className="text-zinc-500 text-sm">@martintondel</p>
        </div>

        <p className="text-sm leading-relaxed font-medium">
          Digital Architect merging technical execution with strategic market positioning. CEO @ Nordic Networks (Closed) | Building MTENK.
        </p>

        <div className="flex flex-wrap gap-x-4 gap-y-2 text-zinc-500 text-xs font-medium">
          <div className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Melhus, Norway</div>
          <div className="flex items-center gap-1"><LinkIcon className="w-3 h-3" /> <span className="text-blue-400">mtenk.no</span></div>
          <div className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Joined March 2026</div>
        </div>

        <div className="flex gap-4 text-xs font-bold pt-1">
          <p>482 <span className="text-zinc-500 font-medium">Following</span></p>
          <p>2.4k <span className="text-zinc-500 font-medium">Followers</span></p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 mt-4 font-bold text-sm">
        <div className="flex-1 text-center py-4 border-b-4 border-blue-500">Posts</div>
        <div className="flex-1 text-center py-4 text-zinc-500">Replies</div>
        <div className="flex-1 text-center py-4 text-zinc-500">Media</div>
      </div>

      {/* Feed */}
      <div className="divide-y divide-white/10">
        {tweets.map(tweet => (
          <div key={tweet.id} className="p-4 flex gap-3 group cursor-pointer hover:bg-zinc-900/50 transition-colors">
            <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
              <img src="/profile.webp" className="w-full h-full object-cover" alt="" />
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-1 text-sm">
                <span className="font-bold">Martin Tøndel</span>
                <Verified className="w-3 h-3 text-blue-400 fill-current" />
                <span className="text-zinc-500">@martintondel · {tweet.time}</span>
              </div>
              <p className="text-sm leading-normal">{tweet.content}</p>
              <div className="flex justify-between items-center text-zinc-500 pt-2 max-w-xs">
                <div className="flex items-center gap-2 group/icon">
                  <MessageCircle className="w-4 h-4 group-hover/icon:text-blue-400" />
                  <span className="text-xs">4</span>
                </div>
                <div className="flex items-center gap-2 group/icon">
                  <Repeat2 className="w-4 h-4 group-hover/icon:text-green-400" />
                  <span className="text-xs">{tweet.retweets}</span>
                </div>
                <div className="flex items-center gap-2 group/icon">
                  <Heart className="w-4 h-4 group-hover/icon:text-red-400" />
                  <span className="text-xs">{tweet.likes}</span>
                </div>
                <Share className="w-4 h-4 hover:text-blue-400" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
