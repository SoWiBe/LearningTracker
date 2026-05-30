import { gql } from "@apollo/client";

export const ADD_TOPIC = gql`
    mutation ($name: String!) {
        addTopic(name: $name) { id }
    }
`

export const LOG_TIME = gql`
    mutation ($topicId: Int!, $minutes: Int!) {
        logTime(topicId: $topicId, minutes: $minutes) { id }
    }
`