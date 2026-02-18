import { LucideIcon } from "lucide-react";
import { ExternalLink } from "lucide-react";

interface Service {
  name: string;
  icon: LucideIcon;
  url: string;
  color: string;
  description: string;
}

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <a
      href={service.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
    >
      <div className={`${service.color} p-6 flex items-center justify-center`}>
        <Icon className="w-16 h-16 text-white" />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-semibold text-gray-900">
            {service.name}
          </h3>
          <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
        </div>
        <p className="text-gray-600 text-sm">{service.description}</p>
        <div className="mt-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 group-hover:bg-gray-800 group-hover:text-white transition-colors">
            Open Service
          </span>
        </div>
      </div>
    </a>
  );
}
