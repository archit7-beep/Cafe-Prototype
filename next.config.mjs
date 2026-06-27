/** @type {import('next').NextConfig} */
const nextConfig = {
    output: "export",
    images: {
        unoptimized: true,
    },
    typescript: {
        ignoreBuildErrors: true, // For rapid prototyping; remove in strict prod
    },
    eslint: {
        ignoreDuringBuilds: true,
    }
};

export default nextConfig;
