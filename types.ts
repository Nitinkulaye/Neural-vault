export type Category = 'all' | 'productivity' | 'finance' | 'research' | 'writing' | 'mindset' | 'secrets';

export interface PromptStats {
    views: number;
    copies: number;
    rating: string;
    trending?: boolean;
}

export interface Prompt {
    id: string;
    category: Category;
    title: string;
    content: string;
    stats?: PromptStats;
}

export interface CategoryConfig {
    id: Category;
    label: string;
    icon: string;
    color: string;
    borderColor: string;
    glowColor: string;
}