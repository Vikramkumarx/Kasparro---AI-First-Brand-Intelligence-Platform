import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ScrollText, User, Settings, ArrowUpRight } from "lucide-react";

const activities = [
    {
        id: 1,
        user: "System",
        action: "completed audit for",
        target: "Kasparro",
        time: "2 mins ago",
        icon: ScrollText,
    },
    {
        id: 2,
        user: "Vikram",
        action: "updated competitors list",
        target: "BrandX",
        time: "4 hours ago",
        icon: User,
    },
    {
        id: 3,
        user: "System",
        action: "detected new keyword opportunity",
        target: "AI SEO Tools",
        time: "12 hours ago",
        icon: ArrowUpRight,
    },
    {
        id: 4,
        user: "Admin",
        action: "changed scraping frequency",
        target: "Daily",
        time: "1 day ago",
        icon: Settings,
    },
];

export function ActivityFeed() {
    return (
        <Card className="col-span-full lg:col-span-3">
            <CardHeader>
                <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {activities.map((activity) => (
                        <div key={activity.id} className="flex items-start gap-4 text-sm">
                            <div className="mt-0.5 rounded-full bg-muted p-1">
                                <activity.icon className="h-4 w-4 text-muted-foreground" />
                            </div>
                            <div className="flex-1 space-y-1">
                                <p className="font-medium leading-none">
                                    <span className="text-primary">{activity.user}</span> {activity.action}{" "}
                                    <span className="font-semibold">{activity.target}</span>
                                </p>
                                <p className="text-xs text-muted-foreground">{activity.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
