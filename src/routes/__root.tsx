import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Lightbox } from "@/components/site/Lightbox";


function NotFoundComponent() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--background)",
        padding: "24px",
      }}
    >
      <div style={{ textAlign: "center", maxWidth: 420 }}>
        <h1 style={{ fontSize: "5rem", fontFamily: "var(--font-display)", color: "var(--accent)" }}>
          404
        </h1>
        <h2 style={{ marginTop: 12 }}>Page not found</h2>
        <p style={{ color: "var(--muted)", marginTop: 8 }}>
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link to="/" className="btn" style={{ marginTop: 24, display: "inline-flex" }}>
          Go home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div style={{ textAlign: "center", maxWidth: 420 }}>
        <h2>Something went wrong</h2>
        <p style={{ color: "var(--muted)", marginTop: 8 }}>Try refreshing the page.</p>
        <button
          className="btn"
          style={{ marginTop: 24 }}
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Wilfred Asumboya — Biomedical Engineering, University of Ghana" },
      {
        name: "description",
        content:
          "Biomedical engineering student at the University of Ghana working on machine learning for medical imaging and clinical prediction.",
      },
      { name: "author", content: "Wilfred Asumboya" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Wilfred Asumboya" },
      {
        property: "og:title",
        content: "Wilfred Asumboya — Biomedical Engineering, University of Ghana",
      },
      {
        name: "twitter:title",
        content: "Wilfred Asumboya — Biomedical Engineering, University of Ghana",
      },
      {
        property: "og:description",
        content:
          "Biomedical engineering student at the University of Ghana working on machine learning for medical imaging and clinical prediction.",
      },
      {
        name: "twitter:description",
        content:
          "Biomedical engineering student at the University of Ghana working on machine learning for medical imaging and clinical prediction.",
      },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <Lightbox />
    </QueryClientProvider>
  );
}
