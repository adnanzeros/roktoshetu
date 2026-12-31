"use client";
import { useCallback, useEffect, useState } from "react";
import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";
export const authClient = createAuthClient({ plugins: [jwtClient()] });
export const groups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export async function api(path, method = "GET", body) {
  const { data } = await authClient.token();
  const res = await fetch(process.env.NEXT_PUBLIC_API_URL + path, {
    method, body: body && JSON.stringify(body),
    headers: { "Content-Type": "application/json", ...(data && { Authorization: `Bearer ${data.token}` }) },
  });
  const json = await res.json().catch(() => null);
  if (!res.ok) throw new Error(json?.message || "Could not complete the request. Try again.");
  return json;
}
export function useApi(path) {
  const [state, set] = useState({ data: null, error: "" });
  const reload = useCallback(() => api(path).then((data) => set({ data, error: "" })).catch((e) => set({ data: null, error: e.message })), [path]);
  useEffect(() => { reload(); }, [reload]);
  return { ...state, reload };
}
export function useGeo() {
  const [geo, set] = useState({ districts: [], upazilas: [] });
  useEffect(() => {
    const get = (n) => fetch(`https://raw.githubusercontent.com/nuhil/bangladesh-geocode/master/${n}/${n}.json`)
      .then((r) => r.json()).then((j) => j.find((x) => x.data).data);
    Promise.all([get("districts"), get("upazilas")]).then(([districts, upazilas]) => set({ districts, upazilas })).catch(() => {});
  }, []);
  return geo;
}
