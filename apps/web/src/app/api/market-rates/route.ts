import { NextResponse } from "next/server";
import { getMarketRatesData } from "@/modules/public/market-rates";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = getMarketRatesData();

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}
