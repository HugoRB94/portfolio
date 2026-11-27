// Lee tus repos públicos de GitHub al compilar la web (en cada despliegue de Vercel).
// Si GitHub no responde, la sección simplemente no aparece y la web se publica igual.

export interface Repo {
  name: string;
  description: string | null;
  language: string | null;
  url: string;
  stars: number;
  pushedAt: string;
}

export async function getPublicRepos(user: string, exclude: string[] = []): Promise<Repo[]> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'portfolio-build',
  };
  // Opcional: un token en Vercel (GITHUB_TOKEN) evita el límite de peticiones anónimas.
  const token = import.meta.env.GITHUB_TOKEN ?? process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, { headers });
    if (!res.ok) return [];
    const data = (await res.json()) as any[];
    const skip = new Set(exclude.map((n) => n.toLowerCase()));
    return data
      .filter((r) => !r.fork && !r.archived && !skip.has(r.name.toLowerCase()) && r.name.toLowerCase() !== user.toLowerCase())
      .map((r) => ({
        name: r.name,
        description: r.description,
        language: r.language,
        url: r.html_url,
        stars: r.stargazers_count,
        pushedAt: r.pushed_at,
      }));
  } catch {
    return [];
  }
}
