export interface SubMenuItem {
    name: string;
    link: string;
}

export interface MenuItem {
    name: string;
    subItems: SubMenuItem[];
}

export interface SiteConfig {
    siteTitle: string;
    siteDescription: string;
    faviconUrl?: string;
    logoUrl?: string;
    contactEmail: string;
    twitterUrl?: string;
    facebookUrl?: string;
    instagramUrl?: string;
    copyrightText: string;
    headerLayout: 'standard' | 'centered';
    headerCtaText: string;
    headerCtaLink: string;
    stickyHeader: boolean;
    menuItems: MenuItem[];
}
