/**
 * 404 Not Found page (used as catch-all).
 * Shown for both authenticated and unauthenticated users.
 */
import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Aurora, Magnetic } from "@/components/fx";

export default function NotFoundPage() {
  const reduce = useReducedMotion();
  const digits = ["4", "0", "4"];

  return (
    <div className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-cream px-4 py-16 text-ink-950 sm:px-6">
      <Aurora />
      

      <div className="relative w-full max-w-xl text-center">
        {/* Giant 404 — each digit drops in once with a spring. */}
        <div
          aria-hidden
          className="relative mb-2 flex select-none items-center justify-center font-display font-extrabold leading-[0.85] tracking-[-0.07em]"
        >
          
          {digits.map((d, i) => (
            <motion.span
              key={i}
              className="text-brand-500 inline-block text-[34vw] sm:text-[11rem] md:text-[13rem]"
              initial={reduce ? false : { opacity: 0, y: 40, rotate: i === 1 ? 0 : i === 0 ? -10 : 10 }}
              animate={reduce ? undefined : { opacity: 1, y: 0, rotate: 0 }}
              transition={
                reduce
                  ? undefined
                  : {
                      opacity: { duration: 0.4, delay: i * 0.08 },
                      y: { type: "spring", stiffness: 260, damping: 18, delay: i * 0.08 },
                      rotate: { type: "spring", stiffness: 260, damping: 16, delay: i * 0.08 },
                    }
              }
            >
              {d}
            </motion.span>
          ))}
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink-950 sm:text-4xl">
            Page <span className="text-brand-500">not found.</span>
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-[15px] text-ink-600">
            The page you're looking for doesn't exist or may have moved.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              onClick={() => window.history.back()}
              className="btn-secondary !rounded-full !border-[1.5px] !border-ink-950 !bg-transparent !shadow-none hover:!bg-ink-950 hover:!text-white group w-full min-h-[44px] sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-500 ease-spring group-hover:-translate-x-1" strokeWidth={1.8} />
              Go back
            </button>
            <Magnetic strength={0.3} className="w-full sm:w-auto">
              <Link to="/" className="btn-primary !rounded-full border border-ink-950 group w-full min-h-[44px] px-6 sm:w-auto">
                <Home
                  className="h-4 w-4 transition-transform duration-500 ease-spring group-hover:-translate-y-0.5 group-hover:rotate-[-10deg]"
                  strokeWidth={1.8}
                />
                Home
              </Link>
            </Magnetic>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
