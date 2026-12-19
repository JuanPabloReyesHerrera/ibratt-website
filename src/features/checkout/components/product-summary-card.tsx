import { Button } from "@/components/ui";
import { useCartStore } from "@/features/cart/store/useCartStore";
import { formatPrice } from "@/lib/utils";
import { Check, Trash } from "lucide-react";
import { useShallow } from "zustand/shallow";

export function ProductSummaryCard() {
  const { items, removeItem, total } = useCartStore(
    useShallow((state) => ({
      items: state.items,
      removeItem: state.removeItem,
      total: state.total,
    })),
  );

  const totalCheckout = total();

  return (
    <div className="relative w-full h-fit rounded-xl bg-zinc-900/50 border border-zinc-800/60">
      <div className="aspect-square overflow-scroll [scrollbar-width:none] [&::-webkit-scrollbar]:hidden animate-in fade-in duration-1500 mb-12">
        {items.map((item, i) => (
          <div
            key={item.productId}
            className="text-white bg-zinc-950/90 border rounded-2xl p-4 m-2 shadow-sm shadow-zinc-500/20 animate-in slide-in-from-bottom duration-1000 hover:bg-zinc-700/10 active:bg-zinc-700/10"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex items-start justify-between gap-4">
              {/* Left */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <span className="font-medium text-zinc-100 text-sm">
                    {item.name}
                  </span>
                  <span className="text-[10px] tracking-wider uppercase font-medium px-2 py-0.5 rounded-md border bg-zinc-800 text-zinc-400 border-zinc-700">
                    {item.plan.label}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-1 pl-6">
                  {item.plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 shrink-0 text-zinc-700" />
                      <span className="text-xs text-zinc-500 truncate">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: price */}
              <div className="text-right flex flex-col items-end gap-2">
                <span className="text-xl font-semibold transition-colors duration-200 text-zinc-400">
                  {formatPrice(item.plan.price)}
                </span>
                <Button
                  variant={"destructive"}
                  className="w-fit"
                  aria-label={`Quitar ${item.name}`}
                  onClick={() => removeItem(item.productId)}
                >
                  <Trash />
                </Button>
              </div>
            </div>
          </div>
        ))}
        <div className="absolute bottom-0 rounded-b-xl h-12 w-full border-t border-zinc-800 flex justify-between items-center px-4 bg-gray-950 animate-in fade-in slide-in-from-bottom duration-5000">
          <span>Total</span>
          <span className="text-amber-400 font-semibold">
            {formatPrice(totalCheckout)}
          </span>
        </div>
      </div>
    </div>
  );
}
