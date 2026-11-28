import Facebook from "@mui/icons-material/Facebook";
import EmailOutlined from "@mui/icons-material/EmailOutlined";
import PhoneOutlined from "@mui/icons-material/PhoneOutlined";
import PlaceOutlined from "@mui/icons-material/PlaceOutlined";
import DirectionsOutlined from "@mui/icons-material/DirectionsOutlined";
import { business } from "@/data/business";
import { departments } from "@/data/products";

const headingClass = "mb-4 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500";
const linkClass = "transition-colors duration-150 hover:text-neutral-50 focus-visible:text-neutral-50";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 w-full text-neutral-400">
      {/* TOP CURVES — wave divider from GrocerGo's footer */}
      <div aria-hidden className="absolute -top-[6.9rem] w-full rotate-180 overflow-hidden leading-none lg:-top-16">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block h-28 w-[calc(152%+1.3px)] lg:h-16"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".25"
            className="fill-neutral-800"
          />
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            opacity=".5"
            className="fill-neutral-800"
          />
          <path
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
            className="fill-neutral-800"
          />
        </svg>
      </div>

      <div className="bg-neutral-800">
        <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-10 px-8 pb-12 pt-10 text-sm lg:grid-cols-2 md:px-4 sm:grid-cols-1">
          {/* Brand */}
          <section className="col-span-4 lg:col-span-2 sm:col-span-1">
            <p className="text-2xl font-black tracking-[-0.04em] text-neutral-50">
              STEP <span className="text-brand-500">INN</span>
            </p>
            <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-neutral-500">
              Shopping Center
            </p>
            <p className="mt-5 max-w-[38ch] leading-relaxed">{business.description}</p>
            <a
              href={business.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-neutral-700 px-4 py-2 font-semibold text-neutral-300 transition hover:border-neutral-500 hover:text-neutral-50"
            >
              <Facebook fontSize="small" /> Follow on Facebook
            </a>
          </section>

          {/* Departments */}
          <nav aria-label="Departments" className="col-span-2 lg:col-span-1">
            <h2 className={headingClass}>Departments</h2>
            <ul className="space-y-2">
              {departments.map((d) => (
                <li key={d.id}>
                  <a href="#catalog" className={linkClass}>
                    {d.short}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <section className="col-span-3 lg:col-span-1">
            <h2 className={headingClass}>Contact</h2>
            <ul className="space-y-2">
              {business.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className={`inline-flex items-center gap-2 tabular-nums ${linkClass}`}>
                    <PhoneOutlined sx={{ fontSize: 16 }} /> {p.display}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${business.email}`} className={`inline-flex items-center gap-2 break-all ${linkClass}`}>
                  <EmailOutlined sx={{ fontSize: 16 }} /> {business.email}
                </a>
              </li>
            </ul>
          </section>

          {/* Visit */}
          <section className="col-span-3 lg:col-span-2 sm:col-span-1">
            <h2 className={headingClass}>Visit</h2>
            <p className="flex gap-2 leading-relaxed">
              <PlaceOutlined sx={{ fontSize: 16 }} className="mt-0.5 shrink-0" />
              <span>
                {business.address.street}, {business.address.landmark}, {business.address.locality}
                <span className="block text-neutral-500">{business.branchNote}</span>
              </span>
            </p>
            <dl className="mt-4 space-y-1">
              {business.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4">
                  <dt>{h.days}</dt>
                  <dd className="tabular-nums text-neutral-300">{h.time}</dd>
                </div>
              ))}
            </dl>
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-neutral-200 underline-offset-4 hover:underline"
            >
              <DirectionsOutlined sx={{ fontSize: 16 }} /> Google Maps
            </a>
          </section>
        </div>

        {/* Payments */}
        <div className="mx-auto max-w-[1440px] px-8 md:px-4">
          <div className="flex flex-wrap items-center gap-2 border-t border-neutral-700/70 py-6">
            <span className="mr-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">We accept</span>
            {business.payments.map((p) => (
              <span key={p} className="rounded-full border border-neutral-700 px-3 py-1 text-xs font-semibold text-neutral-300">
                {p}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-neutral-900/60">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-8 py-5 text-xs text-neutral-500 md:px-4">
            <p>
              © {year} {business.legalName}. All rights reserved.
            </p>
            <p>
              {business.address.locality}, {business.address.country}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
