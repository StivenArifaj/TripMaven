import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import PageLayout from "@/components/shared/PageLayout";
import { Button } from "@/components/ui/button";
import { MapPinOff } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <PageLayout showFooter={false}>
      <div className="min-h-[80vh] flex items-center justify-center bg-slate-50">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <MapPinOff className="h-10 w-10 text-slate-500" />
          </div>
          <h1 className="text-6xl font-black text-slate-900 mb-2">404</h1>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Page Not Found</h2>
          <p className="text-slate-500 mb-8">
            The destination you're looking for seems to have drifted off our map. Let's get you back on track.
          </p>
          <Link to="/">
            <Button size="lg" className="w-full">
              Return to Home
            </Button>
          </Link>
        </div>
      </div>
    </PageLayout>
  );
};

export default NotFound;
