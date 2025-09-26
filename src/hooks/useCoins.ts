import { useQuery } from "@tanstack/react-query";
import { fetchMarkets } from "../api/coinsApi";
import type { Coin } from "../models/coin";

interface UseCoinsParams {
  page?: number;
  perPage?: number;
  order?: string;
}

export function useCoins({
  page = 1,
  perPage = 50,
  order = "market_cap_desc",
}: UseCoinsParams) {
  return useQuery<Coin[]>({
    queryKey: ["markets", page, perPage, order],
    queryFn: () => fetchMarkets({ page, per_page: perPage, order }),
    retry: 1, // retry once on failure
    staleTime: 1000 * 30, // 30 seconds cache
    placeholderData: [], // empty array before data loads
  });
}
