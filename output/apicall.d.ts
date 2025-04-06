interface APIType {
    userId: string;
    id: number;
    title: string;
    completed: boolean;
}
declare function apiCallHandling(): Promise<APIType>;
