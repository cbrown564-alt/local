import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Workbench routes contain internal data or print tooling, so they must never
// reach the deployed build. They are served on `astro dev` only.
const devOnlyWorkbench = {
  name: "dev-only-workbench",
  hooks: {
    "astro:config:setup": ({ command, injectRoute }) => {
      if (command === "dev") {
        injectRoute({pattern: "/workbench/enniskeen-wave-21", entrypoint: "./src/concepts/enniskeen-country-house/Page.astro"});
        injectRoute({pattern: "/workbench/montalto-original", entrypoint: "./src/concepts/montalto-estate/home.astro"});
        injectRoute({pattern: "/workbench/designs", entrypoint: "./src/workbench/designs.astro"});
        for (const path of ["minimal", "understated-upgrade", "what-brings-you"]) {
          injectRoute({
            pattern: "/for/montalto-estate-front-door/directions/" + path,
            entrypoint: "./src/workbench/montalto-directions/" + path + "/index.astro",
          });
        }
        const clinic = "/for/newry-foot-clinic-n6f2/next";
        injectRoute({ pattern: clinic, entrypoint: "./src/workbench/newry-directions.astro" });
        for (const study of ["plate", "stride"]) {
          injectRoute({
            pattern: clinic + "/" + study,
            entrypoint: "./src/concepts/newry-foot-clinic/next/" + study + ".astro",
          });
        }
        injectRoute({pattern: "/workbench/nearynogs", entrypoint: "./src/films/nearynogs.astro"});
        for (const study of ["london-potters", "montalto-estate"]) {
          injectRoute({
            pattern: "/workbench/" + study,
            entrypoint: "./src/workbench/" + study + ".astro",
          });
        }
        injectRoute({
          pattern: "/workbench/hugh-anthony-interiors",
          entrypoint: "./src/workbench/hugh-anthony-interiors.astro",
        });
        injectRoute({
          pattern: "/workbench/newry-foot-clinic",
          entrypoint: "./src/workbench/newry-foot-clinic.astro",
        });
        injectRoute({
          pattern: "/workbench/scopers-print",
          entrypoint: "./src/workbench/scopers.astro",
        });
        injectRoute({
          pattern: "/workbench/scopers",
          entrypoint: "./src/films/scopers-film.astro",
        });
        injectRoute({
          pattern: "/opportunities",
          entrypoint: "./src/workbench/opportunities.astro",
        });
        injectRoute({
          pattern: "/workbench/print/enniskeen-onesheet",
          entrypoint: "./src/workbench/print/enniskeen-onesheet.astro",
        });
        injectRoute({
          pattern: "/workbench/print/scopers-onesheet",
          entrypoint: "./src/workbench/print/scopers-onesheet.astro",
        });
        injectRoute({
          pattern: "/workbench/og/studio",
          entrypoint: "./src/workbench/og/studio.astro",
        });
        injectRoute({
          pattern: "/workbench/og/home",
          entrypoint: "./src/workbench/og/home.astro",
        });
        injectRoute({
          pattern: "/workbench/og/request",
          entrypoint: "./src/workbench/og/request.astro",
        });
        injectRoute({
          pattern: "/workbench/og/transformations",
          entrypoint: "./src/workbench/og/transformations.astro",
        });
        injectRoute({
          pattern: "/workbench/og/[slug]",
          entrypoint: "./src/workbench/og/[slug].astro",
        });
        injectRoute({
          pattern: "/workbench/montalto-imagery",
          entrypoint: "./src/workbench/montalto-imagery/index.astro",
        });
      }
    },
  },
};

export default defineConfig({
  site: "https://mournemade.co.uk",
  trailingSlash: "always",
  redirects: {
    "/transformations/": "/",
    "/the-map/": "/",
    "/where-it-fails/": "/",
    "/how-its-made/": "/",
    "/why-its-yours/": "/",
  },
  integrations: [
    devOnlyWorkbench,
    sitemap({
      filter: (page) =>
        !page.includes("/films/") &&
        !page.includes("/concepts/") &&
        !page.includes("/for/") &&
        !page.includes("/prototypes/") &&
        !page.includes("/opportunities/"),
    }),
  ],
});
