import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="glass-card max-w-md w-full text-center py-12">
        <h1 className="mb-3 text-5xl font-bold text-primary">404</h1>
        <p className="mb-6 text-lg text-muted-foreground">
          We couldn’t find that page. Let’s get you back to safety.
        </p>
        <a href="/" className="btn-hero inline-block">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
