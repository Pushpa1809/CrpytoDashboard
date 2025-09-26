import coingecko from "./coingeckoClient";
import type { Coin } from "../types/Coin";

// Convert raw API response to Coin type
export const toCoin = (raw: any): Coin => ({
  id: raw.id,
  rank: raw.market_cap_rank,
  name: raw.name, 
  symbol: raw.symbol,
  image: raw.image,
  current_price: raw.current_price,
  price_change_percentage_24h: raw.price_change_percentage_24h,
  market_cap: raw.market_cap,
  total_volume: raw.total_volume,
  market_cap_rank: raw.market_cap_rank,        
  circulating_supply: raw.circulating_supply,  
});

// Parameters for fetching markets
interface FetchMarketsParams {
  page?: number;
  per_page?: number;
  vs_currency?: string;
  order?: string;
}

// Fetch coins from Coingecko API
export async function fetchMarkets({
  page = 1,
  per_page = 50,
  vs_currency = "usd",
  order = "market_cap_desc",
}: FetchMarketsParams = {}): Promise<Coin[]> {
  const resp = await coingecko.get("/coins/markets", {
    params: {
      vs_currency,
      order,
      per_page,
      page,
      sparkline: false,
      price_change_percentage: "24h",
    },
  });

  if (!Array.isArray(resp.data)) {
    throw new Error("Failed to fetch markets: unexpected response");
  }

  // Map raw API data to Coin[]
  return resp.data.map(toCoin);
}
