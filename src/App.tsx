import { useState } from "react";
import { useCoins } from "./hooks/useCoins";
import CoinsTable from "./components/Table/CoinsTable";
import HighlightsPanel from "./components/Highlights/HighlightsPanel";
import Spinner from "./components/UI/Spinner";
import ErrorMessage from "./components/UI/ErrorMessage"; 
import type { Coin } from "./types/Coin"; 
function App() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  
  const { data, isLoading, error } = useCoins({ page, perPage: 10 });

  
  const coins = data as Coin[] || [];

  // 🔎 filter coins client-side
  const filteredCoins = coins.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  );

  if (isLoading) return <Spinner />;

  if (error instanceof Error) {
    return (
      <ErrorMessage
        message={`Failed to load data: ${error.message}`}
        onRetry={() => window.location.reload()}
      />
    );
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Crypto Dashboard</h1>
      <HighlightsPanel />

      {/* 🔎 Search Box */}
      <div style={{ margin: "20px 0" }}>
        <input
          type="text"
          placeholder="Search coin..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        />
      </div>

      {/* 📊 Table */}
      <CoinsTable coins={filteredCoins} />

      {/* ⬅️➡️ Pagination */}
      <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
          style={{
            padding: "8px 16px",
            border: "none",
            borderRadius: "6px",
            backgroundColor: page === 1 ? "#ccc" : "#3498db",
            color: "white",
            cursor: page === 1 ? "not-allowed" : "pointer",
          }}
        >
          Previous
        </button>
        <span style={{ alignSelf: "center" }}>Page {page}</span>
        <button
          onClick={() => setPage((p) => p + 1)}
          style={{
            padding: "8px 16px",
            border: "none",
            borderRadius: "6px",
            backgroundColor: "#3498db",
            color: "white",
            cursor: "pointer",
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;






