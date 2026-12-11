import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="max-w-xl mx-auto p-8 space-y-4">
      <h1 className="text-2xl font-bold">Next.js Rendering Strategies</h1>

      <div className="border p-4 rounded">
        <Link href="/ssg" className="text-blue-600 font-semibold underline">1. SSG (Static Site Generation)</Link>
        <p className="text-sm mt-1"><strong>How:</strong> Fetched once at build time (<code>force-cache</code>).</p>
        <p className="text-sm"><strong>Why:</strong> Fastest load via CDN for static content like blogs.</p>
      </div>

      <div className="border p-4 rounded">
        <Link href="/ssr" className="text-blue-600 font-semibold underline">2. SSR (Server-Side Rendering)</Link>
        <p className="text-sm mt-1"><strong>How:</strong> Fetched on server on every request (<code>no-store</code>).</p>
        <p className="text-sm"><strong>Why:</strong> Always shows fresh, live, or personalized data with good SEO.</p>
      </div>

      <div className="border p-4 rounded">
        <Link href="/isr" className="text-blue-600 font-semibold underline">3. ISR (Incremental Static Regeneration)</Link>
        <p className="text-sm mt-1"><strong>How:</strong> Cached statically and rebuilt every 10s (<code>revalidate: 10</code>).</p>
        <p className="text-sm"><strong>Why:</strong> Combines static speed with periodic background updates.</p>
      </div>

      <div className="border p-4 rounded">
        <Link href="/csr" className="text-blue-600 font-semibold underline">4. CSR (Client-Side Rendering)</Link>
        <p className="text-sm mt-1"><strong>How:</strong> Fetched in the browser after mount (<code>&apos;use client&apos;</code> + <code>useEffect</code>).</p>
        <p className="text-sm"><strong>Why:</strong> Best for private user dashboards or heavy interactivity where SEO isn&apos;t needed.</p>
      </div>
    </main>
  );
}
