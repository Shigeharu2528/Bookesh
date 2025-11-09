import { addDays, addMinutes, format } from "date-fns";

export type EventType = "Concert" | "Sports" | "Stand up" | "Event";

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  type: EventType;
  imageUrl: string;
  price: string;
  description: string;
}

interface EventTemplate extends Omit<Event, "date" | "time"> {
  dayOffset: number;
  timeOffsetMinutes?: number;
}

const eventTemplates: EventTemplate[] = [
  {
    id: "1",
    title: "Circus Maximus",
    venue: "Mahalaxmi Race Course, Mumbai",
    type: "Concert",
    imageUrl: "/travis.jpg",
    price: "₹6,999",
    description:
      "SQUADDDDD. Cactus Jack is coming to India. Experience the ultimate music festival with top artists from around the world.",
    dayOffset: 5,
    timeOffsetMinutes: 19 * 60,
  },
  {
    id: "2",
    title: "Messi GOAT Tour, India",
    venue: "Eden Gardens, Kolkata",
    type: "Sports",
    imageUrl: "/messi.jpg",
    price: "₹7999",
    description:
      "The GOAT is coming. Witness football legend Lionel Messi in action at this exclusive exhibition match.",
    dayOffset: 8,
    timeOffsetMinutes: 18 * 60 + 30,
  },
  {
    id: "3",
    title: "Lollapalooza",
    venue: "Mahalaxmi Race Course, Mumbai",
    type: "Concert",
    imageUrl: "/lolla.jpg",
    price: "₹4999",
    description:
      "The iconic music festival returns to India with an incredible lineup of international and local artists.",
    dayOffset: 13,
    timeOffsetMinutes: 19 * 60,
  },
  {
    id: "4",
    title: "Rolling Loud",
    venue: "DY Patil, Navi Mumbai",
    type: "Concert",
    imageUrl: "/rollingloud.jpg",
    price: "₹6,299",
    description:
      "The world's largest hip-hop festival comes to India featuring the biggest names in rap and hip-hop.",
    dayOffset: 16,
    timeOffsetMinutes: 18 * 60,
  },
  {
    id: "5",
    title: "Vir Das India Tour",
    venue: "Chennai",
    type: "Stand up",
    imageUrl: "/virdas.jpg",
    price: "₹1,499",
    description:
      "Emmy-winning comedian Vir Das brings his latest stand-up special to cities across India.",
    dayOffset: 21,
    timeOffsetMinutes: 20 * 60,
  },
  {
    id: "6",
    title: "Royal Enfield Motoverse",
    venue: "Goa",
    type: "Event",
    imageUrl: "/re.jpg",
    price: "₹999",
    description:
      "The ultimate celebration of motorcycling culture with rides, exhibitions, and live music.",
    dayOffset: 24,
    timeOffsetMinutes: 17 * 60,
  },
];

const scheduleAnchor = new Date();

export const eventsData: Event[] = eventTemplates.map((event, index) => {
  const eventDate = addDays(scheduleAnchor, event.dayOffset ?? index * 3);
  const eventTime = addMinutes(
    scheduleAnchor,
    event.timeOffsetMinutes ?? 18 * 60 + index * 45
  );

  return {
    ...event,
    date: format(eventDate, "MMM d, yyyy"),
    time: format(eventTime, "h:mm a"),
  };
});
