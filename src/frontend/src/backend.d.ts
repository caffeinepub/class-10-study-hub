import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface Note {
    id: bigint;
    title: string;
    content: string;
    subject: string;
    createdAt: bigint;
    updatedAt: bigint;
}
export interface ChatMessage {
    id: bigint;
    question: string;
    answer: string;
    timestamp: bigint;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface backendInterface {
    askQuestion(question: string): Promise<string>;
    clearChatHistory(): Promise<boolean>;
    createNote(title: string, content: string, subject: string): Promise<Note>;
    deleteNote(id: bigint): Promise<boolean>;
    getChatHistory(): Promise<Array<ChatMessage>>;
    getNotes(): Promise<Array<Note>>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateNote(id: bigint, title: string, content: string, subject: string): Promise<Note | null>;
}
