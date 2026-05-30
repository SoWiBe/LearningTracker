import { useMutation, useQuery } from '@apollo/client/react'
import './App.css'
import { GET_TOPICS } from './graphql/queries/query'
import { ADD_TOPIC, LOG_TIME } from './graphql/mutations/mutation';
import { useState } from 'react';

export default function App() {
  const { data, refetch } = useQuery<any>(GET_TOPICS);
  const [addTopic] = useMutation<any, any>(ADD_TOPIC);
  const [logTime] = useMutation<any, any>(LOG_TIME);
  const [name, setName] = useState("");

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Learning Tracker</h1>

      <div>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New topic"
        />
        <button
          onClick={async () => {
            await addTopic({ variables: { name } });
            setName("");
            refetch();
          }}
        >
          Add
        </button>
      </div>

      <ul>
        {data?.topics?.map((t: any) => {
          const total = t.timeEntries.reduce(
            (sum: number, e: any) => sum + e.minutes,
            0
          );
          return (
            <li key={t.id}>
              <strong>{t.name}</strong> — {total} min{" "}
              <button
                onClick={async () => {
                  await logTime({ variables: { topicId: t.id, minutes: 25 } });
                  refetch();
                }}
              >
                +25 min
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}