const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getSystemInformation() {
  const res = await fetch(`${API_URL}/api/systeminformation`);

  if (!res.ok) {
    throw new Error("coudn't get the system information for some reason");
  }
  return res.json();
}
