import { useState, type ChangeEvent } from "react";
import axios from "axios";

interface getUniversities{
  name: string;
  country: string;
}
function App() {
  const [country, setCountry] = useState("");
  const [universities, setUniversities] = useState<getUniversities[]>([]);
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  function handleCountryInput(e: ChangeEvent<HTMLInputElement>) {
    setCountry(e.target.value);
  }
  async function fetchUniversities() {
    if (!country) {
      alert("Please enter a country");
      return;
    }
    try {
      setError("")
      setLoading(true)
      const response = await axios.get(
        "http://universities.hipolabs.com/search?country=" + country
      );
      setUniversities(response.data);
    } catch (error) {
      setError("something went wrong")
      console.log("Axios error:", error);
    } finally{
      setLoading(false)
    }
  }
  return (
    <div className="body">
      <h2>Get Universities</h2>
      <div className="form">
      <input
        type="text"
        placeholder="enter country name"
        onChange={handleCountryInput}
      />
      
      <button onClick={fetchUniversities}>Search</button>
      </div>
      <ul>
        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}
        {!error && !loading && universities.length === 0 && <p>No universities found.</p>}
        {!error && !loading && universities.length > 0 && (
          universities.map((uni, idx) => (
          <div className="universities" key={idx}>
            <a href={`https://${uni.domains[0]}`} target="_blank" className="uni">{uni.name}</a>
          </div>
        ))
        )}
      </ul>
    </div>
  );
}

export default App;
