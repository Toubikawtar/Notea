import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, TrendingDown } from "lucide-react";

interface Store {
  name: string;
  price: number;
  logo: string;
  url?: string;
  badge?: string;
}

interface PriceComparisonProps {
  productName: string;
  stores: Store[];
}

export default function PriceComparison({ productName, stores }: PriceComparisonProps) {
  // Trier par prix croissant
  const sortedStores = [...stores].sort((a, b) => a.price - b.price);
  const bestPrice = sortedStores[0].price;
  const averagePrice = stores.reduce((sum, store) => sum + store.price, 0) / stores.length;

  return (
    <div className="bg-card/30 border border-white/5 p-6 rounded-lg space-y-6">
      <div className="space-y-2">
        <h3 className="text-2xl font-serif text-white">{productName}</h3>
        <div className="flex items-center gap-4">
          <div>
            <p className="text-sm text-gray-400">Meilleur prix</p>
            <p className="text-3xl font-serif text-primary">{bestPrice}€</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Prix moyen</p>
            <p className="text-lg text-gray-300">{averagePrice.toFixed(2)}€</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {sortedStores.map((store, idx) => {
          const savings = store.price - bestPrice;
          const savingsPercent = ((savings / store.price) * 100).toFixed(1);

          return (
            <div
              key={idx}
              className={`flex items-center justify-between p-4 rounded-lg border transition-all duration-300 ${
                idx === 0
                  ? "bg-primary/10 border-primary/30 hover:bg-primary/20"
                  : "bg-black/20 border-white/5 hover:border-primary/30"
              }`}
            >
              <div className="flex items-center gap-4 flex-1">
                <img
                  src={store.logo}
                  alt={store.name}
                  className="h-10 w-auto object-contain brightness-0 invert"
                />
                <div>
                  <p className="font-medium text-white">{store.name}</p>
                  {store.badge && (
                    <Badge variant="secondary" className="mt-1 text-xs">
                      {store.badge}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-2xl font-serif text-primary">{store.price}€</p>
                  {savings > 0 && (
                    <div className="flex items-center gap-1 text-green-400 text-sm mt-1">
                      <TrendingDown className="h-3 w-3" />
                      <span>+{savingsPercent}%</span>
                    </div>
                  )}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-primary/30 hover:border-primary hover:bg-primary/10"
                  asChild
                >
                  <a href={store.url || "#"} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-black/30 border border-white/5 p-4 rounded-lg">
        <p className="text-sm text-gray-400">
          💡 <span className="text-gray-300">Économisez jusqu'à <span className="text-primary font-semibold">{(((Math.max(...stores.map(s => s.price)) - bestPrice) / Math.max(...stores.map(s => s.price))) * 100).toFixed(0)}%</span> en comparant les prix</span>
        </p>
      </div>
    </div>
  );
}
