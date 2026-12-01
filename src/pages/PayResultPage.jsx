/**
 * Where Xendit sends a guest after paying a Botlify payment link.
 * /pay/thanks → success, /pay/failed → didn't go through.
 */
import { useParams } from "react-router-dom";
import { CheckCircle2, XCircle } from "lucide-react";

export default function PayResultPage() {
  const { result } = useParams();
  const ok = result !== "failed";
  return (
    <div className="min-h-screen grid place-items-center bg-offwhite px-4 font-geist">
      <div className="w-full max-w-sm rounded-[22px] border border-ink-950 bg-white p-7 text-center shadow-[8px_8px_0_0_rgb(var(--brand-500))]">
        {ok ? (
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
        ) : (
          <XCircle className="mx-auto h-12 w-12 text-rose-500" />
        )}
        <h1 className="font-display mt-4 text-[22px] font-extrabold tracking-[-0.02em] text-ink-950">
          {ok ? "Payment received" : "Payment didn't go through"}
        </h1>
        <p className="mt-2 text-[15px] text-neutral-500">
          {ok
            ? "Thank you! Your confirmation is on its way in the chat. You can close this page."
            : "No money was taken. Go back to the chat and open the link again, or try another payment method."}
        </p>
      </div>
    </div>
  );
}
