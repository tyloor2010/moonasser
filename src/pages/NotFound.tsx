import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const NotFound = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Page Not Found — Mohamed Nasser";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
      <div className="max-w-md text-center">
        <p className="font-mono-tech text-xs tracking-[0.3em] text-primary">
          ERROR / 404
        </p>
        <h1 className="font-display mt-4 text-7xl leading-none sm:text-8xl">
          Lost chapter
        </h1>
        <p className="mt-6 text-muted-foreground">
          الصفحة{" "}
          <span className="font-mono-tech text-foreground break-all">
            {pathname}
          </span>{" "}
          مش موجودة.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center rounded-full border border-border px-6 py-3 text-sm transition-colors hover:border-primary hover:text-primary active:scale-[0.98]"
        >
          ارجع للبداية
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
