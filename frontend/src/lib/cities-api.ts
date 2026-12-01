const getApiBase = () => {
  const envUrl = process.env.NEXT_PUBLIC_API_URL || "";
  if (typeof window === "undefined") {
    // Server-side (during build or SSR) requires absolute URL
    if (envUrl.startsWith("http://") || envUrl.startsWith("https://")) {
      return envUrl;
    }
    return "http://localhost:5000/api";
  }
  return envUrl || "/api";
};

export interface CityFaq {
  question: string;
  answer: string;
}

export interface CityLocationData {
  _id?: string;
  slug: string;
  name: string;
  state: string;
  country: string;
  tagline?: string;
  phone?: string;
  popularAreas: string[];
  localKeywords: string[];
  faqs?: CityFaq[];
  isActive?: boolean;
  createdAt?: string;
}

export async function fetchCities(activeOnly = false): Promise<CityLocationData[]> {
  if (typeof window === "undefined" && process.env.NEXT_PHASE === "phase-production-build") {
    return [];
  }
  try {
    const apiBase = getApiBase();
    const res = await fetch(`${apiBase}/cities${activeOnly ? "?activeOnly=true" : ""}`, {
      next: { revalidate: 60 },
    }).catch(() => null);
    if (!res || !res.ok) return [];
    const data = await res.json().catch(() => ({}));
    return data.cities || [];
  } catch {
    return [];
  }
}

export async function createCity(payload: Partial<CityLocationData>): Promise<{ success: boolean; city?: CityLocationData; message?: string }> {
  try {
    const apiBase = getApiBase();
    const res = await fetch(`${apiBase}/cities`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function updateCity(id: string, payload: Partial<CityLocationData>): Promise<{ success: boolean; city?: CityLocationData; message?: string }> {
  try {
    const apiBase = getApiBase();
    const res = await fetch(`${apiBase}/cities/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function deleteCity(id: string): Promise<{ success: boolean; message?: string }> {
  try {
    const apiBase = getApiBase();
    const res = await fetch(`${apiBase}/cities/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    return await res.json();
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}
