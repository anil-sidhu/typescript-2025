interface resultType {
    name: string;
    id: number;
    email: string;
}
interface resultType2 {
    name: string;
    id2: number;
}
declare function complexLogic(): Promise<resultType>;
declare function handlePromise(): Promise<void>;
