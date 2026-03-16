import type { ToastState } from "@/lib/types";

type ToastProps = {
  toast: ToastState | null;
};

export function Toast({ toast }: ToastProps) {
  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-50">
      {toast ? (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900 shadow-lg transition">
          {toast.message}
        </div>
      ) : null}
    </div>
  );
}
