type HighlightProps = {
  title: string;
  value: string | number;
};

function HighlightCard({ title, value }: HighlightProps) {
  return (
    <div
      style={{
        flex: 1,
        padding: "16px",
        margin: "8px",
        backgroundColor: "#f9f9f9",
        borderRadius: "12px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}
    >
      <h3 style={{ margin: "0 0 8px 0", fontSize: "16px", color: "#555" }}>
        {title}
      </h3>
      <p style={{ margin: 0, fontSize: "20px", fontWeight: "bold" }}>{value}</p>
    </div>
  );
}

export default function HighlightsPanel() {
  return (
    <div style={{ display: "flex", gap: "16px", marginBottom: "20px" }}>
      <HighlightCard title="Total Market Cap" value="$1.2T" />
      <HighlightCard title="24h Volume" value="$45B" />
      <HighlightCard title="BTC Dominance" value="56%" />
    </div>
  );
}
