export async function fetchCountries() {
  try {
    const res = await fetch("https://api.first.org/data/v1/countries");
    if (!res.ok) {
      throw new Error("Failed to fetch countries");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching countries:", error);
    return null;
  }
}
