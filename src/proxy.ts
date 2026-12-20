import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Tout sauf les fichiers statiques, les routes internes de Next.js et les images de partage.
  matcher: "/((?!api|_next|_vercel|.*opengraph-image.*|.*\\..*).*)",
};
