"use client";

import ServiceCard from "@/components/ServiceCard";
import { Youtube, Twitch, Film, Package } from "lucide-react";

const services = [
  {
    name: "YouTube",
    icon: Youtube,
    url: "https://www.youtube.com",
    color: "bg-red-500",
    description: "Watch videos, music, and live streams",
  },
  {
    name: "Twitch",
    icon: Twitch,
    url: "https://www.twitch.tv",
    color: "bg-purple-600",
    description: "Live streaming and gaming content",
  },
  {
    name: "Netflix",
    icon: Film,
    url: "https://www.netflix.com",
    color: "bg-red-600",
    description: "Movies, series, and documentaries",
  },
  {
    name: "Amazon Prime",
    icon: Package,
    url: "https://www.amazon.com/primevideo",
    color: "bg-blue-500",
    description: "Prime Video streaming service",
  },
];

export default function Home() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Streaming Services
        </h1>
        <p className="text-gray-600">
          Quick access to your favorite streaming platforms
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service) => (
          <ServiceCard key={service.name} service={service} />
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button className="px-4 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors">
            View All Subscriptions
          </button>
          <button className="px-4 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors">
            Manage Watchlists
          </button>
        </div>
      </div>
    </div>
  );
}
