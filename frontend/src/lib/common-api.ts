import { apiFetch } from "@/lib/api";

export interface FaqItem {
  _id?: string;
  question: string;
  answer: string;
  category?: string;
  order?: number;
}

export interface TechnologyItem {
  _id?: string;
  name: string;
  category: string;
  icon: string;
  order?: number;
}

export interface IndustryItem {
  _id?: string;
  name: string;
  iconName: string;
  image?: string;
  text: string;
  order?: number;
}

export async function fetchCommonFaqs(): Promise<FaqItem[]> {
  try {
    const data = await apiFetch<{ success: boolean; data: FaqItem[] }>("/common/faqs");
    return data && data.success ? data.data : [];
  } catch {
    return [];
  }
}

export async function fetchCommonTechnologies(): Promise<TechnologyItem[]> {
  try {
    const data = await apiFetch<{ success: boolean; data: TechnologyItem[] }>("/common/technologies");
    return data && data.success ? data.data : [];
  } catch {
    return [];
  }
}

export async function fetchCommonIndustries(): Promise<IndustryItem[]> {
  try {
    const data = await apiFetch<{ success: boolean; data: IndustryItem[] }>("/common/industries");
    return data && data.success ? data.data : [];
  } catch {
    return [];
  }
}

export async function createCommonFaq(payload: Omit<FaqItem, "_id">) {
  return apiFetch<{ success: boolean; data: FaqItem }>("/common/faqs", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateCommonFaq(id: string, payload: Partial<FaqItem>) {
  return apiFetch<{ success: boolean; data: FaqItem }>(`/common/faqs/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function deleteCommonFaq(id: string) {
  return apiFetch<{ success: boolean; message: string }>(`/common/faqs/${id}`, {
    method: "DELETE",
  });
}

export async function createCommonTechnology(payload: Omit<TechnologyItem, "_id">) {
  return apiFetch<{ success: boolean; data: TechnologyItem }>("/common/technologies", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateCommonTechnology(id: string, payload: Partial<TechnologyItem>) {
  return apiFetch<{ success: boolean; data: TechnologyItem }>(`/common/technologies/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function deleteCommonTechnology(id: string) {
  return apiFetch<{ success: boolean; message: string }>(`/common/technologies/${id}`, {
    method: "DELETE",
  });
}

export async function createCommonIndustry(payload: Omit<IndustryItem, "_id">) {
  return apiFetch<{ success: boolean; data: IndustryItem }>("/common/industries", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateCommonIndustry(id: string, payload: Partial<IndustryItem>) {
  return apiFetch<{ success: boolean; data: IndustryItem }>(`/common/industries/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function deleteCommonIndustry(id: string) {
  return apiFetch<{ success: boolean; message: string }>(`/common/industries/${id}`, {
    method: "DELETE",
  });
}
