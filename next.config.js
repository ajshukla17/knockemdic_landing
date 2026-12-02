/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    ...(process.env.VITE_PATIENT_APP_URL
      ? { VITE_PATIENT_APP_URL: process.env.VITE_PATIENT_APP_URL }
      : {}),
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/dymgwyxbo/**',
      },
    ],
  },
};

module.exports = nextConfig;
