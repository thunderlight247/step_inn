import { business } from "@/data/business";

const SHORT_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export type StoreStatus = {
  isOpen: boolean;
  label: string;
  detail: string;
  closingSoon: boolean;
  /** JS weekday in Dormaa Ahenkro right now (0 = Sunday) */
  today: number;
};

/** Current weekday and minutes-after-midnight in Ghana, regardless of the visitor's timezone. */
export function getAccraTime(date: Date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: business.timeZone,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "0";

  const day = Math.max(0, SHORT_DAYS.indexOf(get("weekday")));
  let hour = Number(get("hour"));
  if (hour === 24) hour = 0;
  return { day, minutes: hour * 60 + Number(get("minute")) };
}

export function formatMinutes(total: number): string {
  const h = Math.floor(total / 60);
  const m = total % 60;
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function getStoreStatus(date: Date = new Date()): StoreStatus {
  const { day, minutes } = getAccraTime(date);
  const today = business.weeklySchedule[day];

  if (minutes >= today.open && minutes < today.close) {
    const left = today.close - minutes;
    return {
      isOpen: true,
      label: "Open now",
      detail: `Closes ${formatMinutes(today.close)}`,
      closingSoon: left <= 60,
      today: day,
    };
  }

  if (minutes < today.open) {
    return {
      isOpen: false,
      label: "Closed",
      detail: `Opens ${formatMinutes(today.open)} today`,
      closingSoon: false,
      today: day,
    };
  }

  const tomorrow = business.weeklySchedule[(day + 1) % 7];
  return {
    isOpen: false,
    label: "Closed",
    detail: `Opens ${formatMinutes(tomorrow.open)} tomorrow`,
    closingSoon: false,
    today: day,
  };
}
