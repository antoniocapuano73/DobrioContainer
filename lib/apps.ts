export type AppLink = {
    id: string;
    name: string;
    icon: string; // path to icon or simple identifier
    url: string;
};

// Start with hardcoded apps as per MVP
export const INITIAL_APPS: AppLink[] = [
    {
        id: "1",
        name: "ERP Core",
        icon: "box",
        url: "https://erp.dobrio.com",
    },
    {
        id: "2",
        name: "CRM",
        icon: "users",
        url: "https://crm.dobrio.com",
    },
    {
        id: "3",
        name: "Analytics",
        icon: "bar-chart",
        url: "https://analytics.dobrio.com",
    },
    {
        id: "4",
        name: "Settings",
        icon: "settings",
        url: "/settings",
    },
    {
        id: "5",
        name: "Helpdesk",
        icon: "help-circle",
        url: "https://support.dobrio.com",
    },
    {
        id: "6",
        name: "Mail",
        icon: "mail",
        url: "https://mail.dobrio.com",
    },
];
