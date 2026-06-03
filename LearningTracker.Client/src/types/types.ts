interface BaseModel { id: number }

export interface Topic extends BaseModel {
    name: string,
    createdAt: string
}

export interface TimeEntry extends BaseModel {
    topicId: number,
    minutes: number,
    loggedAt: string
}

export interface TopicWithEntries extends Topic {
    timeEntries: TimeEntry[]
}