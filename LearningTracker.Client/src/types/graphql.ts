import type { TimeEntry, Topic, TopicWithEntries } from "./types";

export interface GetTopicsResponse {
    topics: TopicWithEntries[];
}

export interface AddTopicVariables {
    name: string;
}

export interface AddTopicResponse {
    addTopic: Topic;
}

export interface LogTimeVariables {
    topicId: number;
    minutes: number;
}

export interface LogTimeResponse {
    logTime: TimeEntry;
}