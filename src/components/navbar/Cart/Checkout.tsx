"use client";
import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import WhatsApp from "@mui/icons-material/WhatsApp";
import PhoneOutlined from "@mui/icons-material/PhoneOutlined";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import { useAppContext } from "@/context/AppContext";
import { business } from "@/data/business";
import { formatCedi } from "@/lib/format";
import {
  buildOrderMessage,
  fulfillmentOptions,
  getWhatsAppUrl,
  isValidGhanaPhone,
  needsAddress,
  paymentOptions,
} from "@/lib/whatsapp";

type Errors = Partial<Record<"name" | "phone" | "landmark", string>>;

function OptionCard({
  name,
  checked,
  onChange,
  label,
  hint,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  label: string;
  hint: string;
}) {
  return (
    <label
      className={`flex cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 transition ${
        checked
          ? "border-neutral-900 bg-neutral-100"
          : "border-neutral-200/80 hover:border-neutral-300 hover:bg-neutral-100/60"
      }`}
    >
      <input type="radio" name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        aria-hidden
        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 transition peer-focus-visible:ring-2 peer-focus-visible:ring-brand-600 peer-focus-visible:ring-offset-2 ${
          checked ? "border-neutral-900" : "border-neutral-300"
        }`}
      >
        {checked && <span className="h-1.5 w-1.5 rounded-full bg-neutral-900" />}
      </span>
      <span>
        <span className="block text-sm font-bold text-neutral-900">{label}</span>
        <span className="block text-xs text-neutral-500">{hint}</span>
      </span>
    </label>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-neutral-500">
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            className="mt-1 text-xs font-semibold text-brand-600"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputClass =
  "w-full rounded-xl border bg-neutral-50 px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-500 focus:bg-white/70";

export default function Checkout({ onDone, onBack }: { onDone: () => void; onBack: () => void }) {
  const { cartLines, subtotal, totalItems, checkout, updateCheckout, clearCart, showSnackbar } =
    useAppContext();
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const delivery = needsAddress(checkout.fulfillment);

  const message = useMemo(
    () => buildOrderMessage(cartLines, subtotal, checkout),
    [cartLines, subtotal, checkout],
  );

  const validate = (): Errors => {
    const next: Errors = {};
    if (checkout.name.trim().length < 2) next.name = "Please enter your name.";
    if (!isValidGhanaPhone(checkout.phone)) next.phone = "Enter a valid Ghana number, e.g. 024 123 4567.";
    if (delivery && checkout.landmark.trim().length < 3)
      next.landmark = "Tell us a landmark or area in Dormaa Ahenkro.";
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      showSnackbar("Please complete the highlighted fields.", "error");
      return;
    }
    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
        <motion.span
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-brand-600"
        >
          <CheckCircleRounded fontSize="large" />
        </motion.span>
        <h3 className="mt-5 text-lg font-bold text-neutral-900">Almost done!</h3>
        <p className="mt-1 max-w-[18rem] text-sm leading-relaxed text-neutral-500">
          WhatsApp has opened with your order. Tap <strong className="text-neutral-800">Send</strong> there so
          Step Inn can confirm it. If WhatsApp didn&apos;t open, call us instead.
        </p>
        <a
          href={getWhatsAppUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 text-xs font-bold uppercase tracking-wider text-neutral-700 underline-offset-4 hover:underline"
        >
          Re-open WhatsApp
        </a>
        <a
          href={`tel:${business.primaryPhone.tel}`}
          className="mt-2 text-xs font-bold uppercase tracking-wider text-neutral-700 underline-offset-4 hover:underline"
        >
          Call {business.primaryPhone.display}
        </a>
        <div className="mt-8 flex w-full flex-col gap-2">
          <button
            onClick={() => {
              clearCart();
              showSnackbar("Thank you! Your cart has been cleared.");
              onDone();
            }}
            className="w-full rounded-full bg-neutral-900 py-3.5 text-sm font-bold uppercase tracking-wider text-neutral-50 transition hover:bg-neutral-800"
          >
            Order sent — clear cart
          </button>
          <button
            onClick={() => {
              setSent(false);
              onBack();
            }}
            className="w-full rounded-full py-2 text-xs font-semibold text-neutral-500 transition hover:text-neutral-900"
          >
            Keep my cart
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
      <div data-lenis-prevent className="min-h-0 flex-1 space-y-7 overflow-y-auto overscroll-contain px-6 py-5 xs:px-4">
        <fieldset className="space-y-2">
          <legend className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-neutral-500">
            1 · Fulfillment
          </legend>
          {fulfillmentOptions.map((o) => (
            <OptionCard
              key={o.id}
              name="fulfillment"
              checked={checkout.fulfillment === o.id}
              onChange={() => updateCheckout({ fulfillment: o.id })}
              label={o.id === "pickup" ? `${o.label} (Opposite Presby Park)` : o.label}
              hint={o.hint}
            />
          ))}
        </fieldset>

        <fieldset className="space-y-2">
          <legend className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-neutral-500">
            2 · Payment
          </legend>
          {paymentOptions.map((o) => (
            <OptionCard
              key={o.id}
              name="payment"
              checked={checkout.payment === o.id}
              onChange={() => updateCheckout({ payment: o.id })}
              label={o.label}
              hint={o.hint}
            />
          ))}
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-neutral-500">
            3 · Your details
          </legend>
          <Field id="co-name" label="Full name" error={errors.name}>
            <input
              id="co-name"
              value={checkout.name}
              onChange={(e) => updateCheckout({ name: e.target.value })}
              autoComplete="name"
              placeholder="e.g. Ama Mensah"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "co-name-error" : undefined}
              className={`${inputClass} ${errors.name ? "border-brand-500" : "border-neutral-200/80"}`}
            />
          </Field>
          <Field id="co-phone" label="Phone number" error={errors.phone}>
            <input
              id="co-phone"
              type="tel"
              inputMode="tel"
              value={checkout.phone}
              onChange={(e) => updateCheckout({ phone: e.target.value })}
              autoComplete="tel"
              placeholder="024 123 4567"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "co-phone-error" : undefined}
              className={`${inputClass} ${errors.phone ? "border-brand-500" : "border-neutral-200/80"}`}
            />
          </Field>
          <AnimatePresence initial={false}>
            {delivery && (
              <motion.div
                key="landmark"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <Field id="co-landmark" label="Delivery landmark / area in Dormaa Ahenkro" error={errors.landmark}>
                  <input
                    id="co-landmark"
                    value={checkout.landmark}
                    onChange={(e) => updateCheckout({ landmark: e.target.value })}
                    autoComplete="street-address"
                    placeholder="e.g. Near Presby Park, Newtown"
                    aria-invalid={Boolean(errors.landmark)}
                    aria-describedby={errors.landmark ? "co-landmark-error" : undefined}
                    className={`${inputClass} ${errors.landmark ? "border-brand-500" : "border-neutral-200/80"}`}
                  />
                </Field>
              </motion.div>
            )}
          </AnimatePresence>
          <Field id="co-note" label="Note (optional)">
            <textarea
              id="co-note"
              rows={2}
              value={checkout.note}
              onChange={(e) => updateCheckout({ note: e.target.value })}
              placeholder="Preferred time, substitutions…"
              className={`${inputClass} resize-none border-neutral-200/80`}
            />
          </Field>
        </fieldset>
      </div>

      <footer className="border-t border-neutral-200/60 px-6 pb-6 pt-4 xs:px-4">
        <div className="flex items-baseline justify-between">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-neutral-500">
            Total · {totalItems} item{totalItems === 1 ? "" : "s"}
          </span>
          <span className="text-2xl font-extrabold tabular-nums tracking-tight text-neutral-900">
            {formatCedi(subtotal)}
          </span>
        </div>
        {delivery && <p className="mt-1 text-xs text-neutral-500">Delivery fee confirmed on WhatsApp.</p>}
        <button
          type="submit"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-neutral-900 py-3.5 text-sm font-bold uppercase tracking-wider text-neutral-50 transition hover:bg-neutral-800 active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        >
          <WhatsApp fontSize="small" />
          Send Order via WhatsApp
        </button>
        <a
          href={`tel:${business.primaryPhone.tel}`}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-neutral-200/80 py-3 text-xs font-bold uppercase tracking-wider text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-100"
        >
          <PhoneOutlined sx={{ fontSize: 16 }} />
          Call to Order ({business.primaryPhone.display})
        </a>
      </footer>
    </form>
  );
}
