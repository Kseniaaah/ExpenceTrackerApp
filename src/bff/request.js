const BASE_URL = "http://localhost:3005";

export async function request(path, options) {
  const res = await fetch(`${BASE_URL}${path}`, options);

  const data = await res.json().catch(() => null);

  /*if (!res.ok) {
    const message = (data && data.message) || `HTTP ${res.status}`;
    throw new Error(message);
  }*/

  return data;
}
