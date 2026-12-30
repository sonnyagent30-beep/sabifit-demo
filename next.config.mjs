/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static: no server, no database, no payments, no login.
  output: "export",
  // Must match the repository name the site is deployed under.
  basePath: "/sabifit-demo",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
