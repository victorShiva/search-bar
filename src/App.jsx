import { useEffect } from "react";
import "./App.css";
import { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState([]);
  const [cache, setCache] = useState({});

  const fetchData = async () => {
    if (cache[input]) {
      console.log("cache returned", cache[input]);
      console.log("--", cache);
      setResults(cache[input]);
      return;
    }

    console.log("API CALL", input);
    const data = await fetch("https://dummyjson.com/recipes/search?q=" + input);
    const json = await data.json();
    setResults(json?.recipes);
    setCache((prev) => ({ ...prev, [input]: json?.recipes }));
  };

  useEffect(() => {
    const timer = setTimeout(fetchData, 500);
    return () => {
      clearTimeout(timer);
    };
  }, [input]);
  return (
    <div className='App'>
      <h1>Autocomplete Search Bar</h1>
      <input
        className='search-input'
        type='text'
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onFocus={() => setShowResults(true)}
        onBlur={() => setShowResults(false)}
      />
      {showResults && (
        <div className='results-container'>
          {results.map((r) => (
            <span
              key={r.id}
              className='recipe'>
              {r.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
