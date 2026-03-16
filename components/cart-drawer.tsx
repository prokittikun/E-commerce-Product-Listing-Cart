import type { CartItem } from "@/lib/types";

type CartDrawerProps = {
  isOpen: boolean;
  items: CartItem[];
  totalPrice: number;
  onClose: () => void;
  onIncrement: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onRemove: (productId: string) => void;
  onExportCart: () => void;
};

export function CartDrawer({
  isOpen,
  items,
  totalPrice,
  onClose,
  onIncrement,
  onDecrement,
  onRemove,
  onExportCart,
}: CartDrawerProps) {
  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/30 transition ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-white p-4 shadow-xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-zinc-200 pb-3">
          <h2 className="text-lg font-bold text-zinc-900">Your Cart</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-600 hover:bg-zinc-100"
          >
            Close
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 items-center justify-center text-sm text-zinc-500">
            Your cart is empty.
          </div>
        ) : (
          <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
            {items.map((item) => (
              <article key={item.id} className="rounded-xl border border-zinc-200 p-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-900">{item.name}</h3>
                    <p className="mt-1 text-xs text-zinc-500">${item.price.toFixed(2)} each</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    className="text-xs font-medium text-rose-600 hover:text-rose-700"
                  >
                    Remove
                  </button>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onDecrement(item.id)}
                    className="rounded-md border border-zinc-300 px-2 py-1 text-sm hover:bg-zinc-100"
                  >
                    -
                  </button>
                  <span className="min-w-7 text-center text-sm font-medium">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => onIncrement(item.id)}
                    className="rounded-md border border-zinc-300 px-2 py-1 text-sm hover:bg-zinc-100"
                  >
                    +
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        <footer className="mt-4 border-t border-zinc-200 pt-4">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="font-medium text-zinc-700">Total</span>
            <span className="text-lg font-bold text-zinc-900">${totalPrice.toFixed(2)}</span>
          </div>

          <button
            type="button"
            onClick={onExportCart}
            disabled={items.length === 0}
            className="w-full rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:bg-zinc-300"
          >
            Export Cart (.json)
          </button>
        </footer>
      </aside>
    </>
  );
}
