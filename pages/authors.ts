export interface Author {
    id: string;
    name: string;
    imageUrl: string;
}

export const AUTHORS: Record<string, Author> = {
    'priya-sharma': {
        id: 'priya-sharma',
        name: 'Priya Sharma',
        imageUrl: 'https://i.pravatar.cc/150?img=5',
    },
    'alex-chen': {
        id: 'alex-chen',
        name: 'Alex Chen',
        imageUrl: 'https://i.pravatar.cc/150?img=1',
    },
};