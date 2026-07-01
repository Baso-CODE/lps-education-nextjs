import { baseUrlApi } from "@/utils/config";

export interface SuccessStory {
  id: number;
  name: string;
  jalurMasukPTN: string;
  image: string;
  link_image: string;
  createdAt: string;
  updatedAt: string;
}

export async function getSuccessStory(): Promise<SuccessStory[]> {
  try {
    const response = await fetch(`${baseUrlApi}/successStorylps/all`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result: SuccessStory[] = await response.json();
    return result;
  } catch (error) {
    console.error("Error fetching getSuccessStory:", error);
    throw error;
  }
}
