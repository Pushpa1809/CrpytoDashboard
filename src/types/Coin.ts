export interface Coin {
  id: string;
  rank: number;
  name: string;
  symbol: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  total_volume: number;
  price_change_percentage_24h: number;
  circulating_supply: number;
  total_supply?: number;
  high_24h?: number;
  low_24h?: number;
}
