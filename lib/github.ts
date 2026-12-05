export type Day = { date: string; level: number };

/** Kalender kontribusi publik; diambil saat build. Null kalau gagal diambil. */
export async function getContributions(user: string): Promise<Day[] | null> {
  try {
    const res = await fetch(`https://github.com/users/${user}/contributions`, {
      headers: { "X-Requested-With": "XMLHttpRequest" },
      cache: "force-cache",
    });
    if (!res.ok) return null;
    const html = await res.text();
    const days = [...html.matchAll(/data-date="([\d-]+)"[^>]*data-level="(\d)"/g)]
      .map((m) => ({ date: m[1], level: Number(m[2]) }))
      .sort((a, b) => a.date.localeCompare(b.date));
    return days.length ? days : null;
  } catch {
    return null;
  }
}
