import { AppLink } from "@/lib/apps";
import { Box, Users, BarChart, Settings, HelpCircle, Mail, Globe } from "lucide-react";

// Map string icon names to Lucide components
const IconMap: Record<string, any> = {
    "box": Box,
    "users": Users,
    "bar-chart": BarChart,
    "settings": Settings,
    "help-circle": HelpCircle,
    "mail": Mail,
};

export function AppIcon({ app }: { app: AppLink }) {
    const IconComponent = IconMap[app.icon] || Globe;

    return (
        <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-3 p-6 
                 bg-white/90 dark:bg-slate-800/90 
                 rounded-2xl shadow-sm hover:shadow-xl hover:scale-105 active:scale-95
                 border border-slate-100 dark:border-slate-700
                 transition-all duration-300 group cursor-pointer backdrop-blur-sm"
        >
            <div className="p-4 rounded-full bg-sky-light/30 text-sky-deep group-hover:bg-sky-light group-hover:text-sky-deep transition-colors">
                <IconComponent size={32} />
            </div>
            <span className="font-medium text-slate-700 dark:text-slate-200 text-sm tracking-wide group-hover:text-forest transition-colors">
                {app.name}
            </span>
        </a>
    );
}
