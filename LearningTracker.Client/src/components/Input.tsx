interface InputProps {
    name: string,
    setName: () => void,
    addTopic: ({}) => void,
    refetch: () => void;
}

export const Input = ({name, setName, addTopic, refetch}: InputProps) => {
    return (
        <div>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="New topic"
            />
            <button
              onClick={async () => {
                addTopic({ variables: { name } });
                setName("");
                refetch();
              }}
            >
              Add
            </button>
          </div>
    )
}