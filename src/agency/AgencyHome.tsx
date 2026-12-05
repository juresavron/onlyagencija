import LocalizedMarketPage from "./LocalizedMarketPage";
import { getMarket } from "./markets";

export default function AgencyHome() {
  return <LocalizedMarketPage market={getMarket("united-kingdom")!} global />;
}
