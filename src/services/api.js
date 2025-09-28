const BASE_URL = "https://api.jikan.moe/v4";

export const getPopularAnimes = async () => {
  try {
    const response = await fetch(`${BASE_URL}/top/anime`);
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error("Fetch error:", error);
    throw error;
  }
};

export const searchAnimes = async (query) => {
  try {
    const response = await fetch(
      `${BASE_URL}/anime?q=${encodeURIComponent(query)}`
    );
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error("Fetch error:", error);
    throw error;
  }
};
