/** @type {import('next').NextConfig} */
const nextConfig = {
    // Compile the workspace packages (they ship raw TypeScript)
    transpilePackages: ['@kandangi/core', '@kandangi/ui', '@kandangi/auth'],

    // The whole admin host is private
    async headers() {
        return [
            {
                source: '/(.*)',
                headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
            },
        ];
    },

    // Product image uploads post large payloads through server actions
    experimental: {
        serverActions: { bodySizeLimit: '50mb' },
        optimizePackageImports: ['lucide-react'],
    },

    images: {
        remotePatterns: [
            { protocol: 'https', hostname: '**.supabase.co' },
            { protocol: 'https', hostname: 'img.youtube.com' },
            { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
        ],
        // Same custom loader as the storefront — Vercel image optimisation is quota-blocked
        loader: 'custom',
        loaderFile: './lib/image-loader.ts',
        unoptimized: false,
        minimumCacheTTL: 31536000, // 1 year
    },

    reactStrictMode: true,
    swcMinify: true,
};

export default nextConfig;
