import { AppLink } from "@/lib/apps";
import { AppIcon } from "./AppIcon";

export function AppGrid({ apps }: { apps: AppLink[] }) {
    return (
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 w-full max-w-6xl mx-auto p-6">
            {apps.map((app) => (
                <AppIcon key={app.id} app={app} />
            ))}
        </div>
    );
}
