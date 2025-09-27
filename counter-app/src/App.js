import { useState } from 'react'

function CounterButton({label, onClick}) {
    return <button onClick={onClick}>{label}</button>;
}

function App() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h1>Counter App React </h1>
            <p>Count: {count} </p>
            {count >= 10 && <p> Count is at 10!! </p>}

            <CounterButton label = "Increment" onClick={() => setCount(count + 1)} />
            <CounterButton label = "Decrement" onClick={() => setCount(count - 1)} />
            <CounterButton label = "Reset" onClick={() => setCount(0)} />
        </div>
    );
}

export default App;