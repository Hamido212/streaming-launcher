"use client";

import { useState } from "react";
import { Play, Clock, Star, Trash2 } from "lucide-react";

// Mock watchlist data (replace with YouTube API integration later)
const mockWatchlist = [
  {
    id: "1",
    title: "The Last of Us - Season 1",
    platform: "HBO Max",
    thumbnail: "https://via.placeholder.com/300x169/4B5563/FFFFFF?text=The+Last+of+Us",
    duration: "8 episodes",
    rating: 9.1,
  },
  {
    id: "2",
    title: "Stranger Things - Season 4",
    platform: "Netflix",
    thumbnail: "https://via.placeholder.com/300x169/DC2626/FFFFFF?text=Stranger+Things",
    duration: "9 episodes",
    rating: 8.7,
  },
  {
    id: "3",
    title: "The Boys - Season 3",
    platform: "Amazon Prime",
    thumbnail: "https://via.placeholder.com/300x169/2563EB/FFFFFF?text=The+Boys",
    duration: "8 episodes",
    rating: 8.4,
  },
  {
    id: "4",
    title: "Critical Role Campaign 3",
    platform: "YouTube",
    thumbnail: "https://via.placeholder.com/300x169/DC2626/FFFFFF?text=Critical+Role",
    duration: "Ongoing series",
    rating: 9.5,
  },
];

export default function WatchlistPage() {
  const [watchlist, setWatchlist] = useState(mockWatchlist);

  const removeFromWatchlist = (id: string) => {
    setWatchlist(watchlist.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Watchlist</h1>
        <p className="text-gray-600">
          Keep track of shows and videos you want to watch
        </p>
      </div>

      {watchlist.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <Clock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Your watchlist is empty
          </h3>
          <p className="text-gray-500">
            Add shows and videos to watch them later
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {watchlist.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  {item.title}
                </h3>
                <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {item.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    {item.rating}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">
                    {item.platform}
                  </span>
                  <div className="flex gap-2">
                    <button className="p-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors">
                      <Play className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => removeFromWatchlist(item.id)}
                      className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 mb-2">
          💡 YouTube API Integration
        </h3>
        <p className="text-gray-700 text-sm">
          To integrate with YouTube API, add your API key to environment
          variables and enable the YouTube Data API v3 in Google Cloud Console.
          This will allow you to fetch your actual YouTube playlists and watch
          later content.
        </p>
      </div>
    </div>
  );
}
