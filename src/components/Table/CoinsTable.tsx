import type { Coin } from "../../types/Coin";

interface CoinsTableProps {
  coins: Coin[];
}

export default function CoinsTable({ coins }: CoinsTableProps) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Symbol</th>
          <th>Price</th>
          <th>Market Cap</th>
          <th>24h Change</th>
        </tr>
      </thead>
      <tbody>
        {coins.map((coin) => (
          <tr key={coin.id}>
            <td>
              <img src={coin.image} alt={coin.name} width={20} style={{ marginRight: 8 }} />
              {coin.name}
            </td>
            <td>{coin.symbol.toUpperCase()}</td>
            <td>${coin.current_price.toLocaleString()}</td>
            <td>${coin.market_cap.toLocaleString()}</td>
            <td
              style={{
                color: coin.price_change_percentage_24h >= 0 ? "green" : "red",
              }}
            >
              {coin.price_change_percentage_24h.toFixed(2)}%
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
