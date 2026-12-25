/** @type {import('next').NextConfig} */
const nextConfig = {
  // the browser only learns whether the server has a key, so the button can say so
  env: { RECIPES_ON: String(Boolean(process.env.OPENAI_API_KEY)) },
};

export default nextConfig;
