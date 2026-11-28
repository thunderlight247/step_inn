"use client";
import { motion } from "framer-motion";
import StorefrontOutlined from "@mui/icons-material/StorefrontOutlined";
import ShoppingBagOutlined from "@mui/icons-material/ShoppingBagOutlined";
import LocalShippingOutlined from "@mui/icons-material/LocalShippingOutlined";
import ContactlessOutlined from "@mui/icons-material/ContactlessOutlined";

const services = [
  {
    icon: StorefrontOutlined,
    title: "In-Store Shopping",
    text: "Walk the aisles — first floor, opposite Presby Park.",
  },
  {
    icon: ShoppingBagOutlined,
    title: "In-Store Pickup",
    text: "Order on WhatsApp, collect when it suits you.",
  },
  {
    icon: LocalShippingOutlined,
    title: "No-Contact Delivery",
    text: "Local delivery around Dormaa Ahenkro, left at your door.",
  },
  {
    icon: ContactlessOutlined,
    title: "NFC & Mobile Money",
    text: "Cash, MTN MoMo, Telecel Cash, ATMoney and tap-to-pay.",
  },
];

export default function ServiceStrip() {
  return (
    <section aria-label="Store services" className="w-full border-b border-neutral-200/60 bg-neutral-50">
      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
        className="mx-auto grid max-w-[1440px] grid-cols-4 divide-x divide-neutral-200/60 lg:grid-cols-2 lg:divide-x-0 sm:grid-cols-1"
      >
        {services.map(({ icon: Icon, title, text }) => (
          <motion.li
            key={title}
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
            }}
            className="group flex items-start gap-4 px-8 py-7 transition-colors hover:bg-neutral-100/70 lg:border-b lg:border-neutral-200/60 md:px-4 md:py-5"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-neutral-200/60 bg-neutral-100 text-neutral-700 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:text-brand-600">
              <Icon fontSize="small" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-neutral-900">{title}</h3>
              <p className="mt-0.5 text-sm leading-relaxed text-neutral-500">{text}</p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
