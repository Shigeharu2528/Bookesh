const BASE_URL =
  import.meta.env.VITE_JAVA_BACKEND_URL?.replace(/\/$/, "") || "http://localhost:8080";

export type JavaFeaturedEvent = {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  type: string;
  imageUrl: string;
  price: string;
  description: string;
};

type FeaturedEventsResponse = {
  events: JavaFeaturedEvent[];
};

export async function fetchFeaturedEvents(): Promise<JavaFeaturedEvent[]> {
  const response = await fetch(`${BASE_URL}/api/featured-events`, {
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Java backend request failed: ${response.status}`);
  }

  const data = (await response.json()) as FeaturedEventsResponse;
  if (!Array.isArray(data.events)) {
    throw new Error("Java backend responded without an events array");
  }

  return data.events;
}

export async function fetchHealth(): Promise<Record<string, unknown>> {
  const response = await fetch(`${BASE_URL}/api/health`, {
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Java backend health failed: ${response.status}`);
  }

  return response.json();
}
