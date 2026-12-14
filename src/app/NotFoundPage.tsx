import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { buttonStyles } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

export default function NotFoundPage() {
  return (
    <div className="container-x py-20">
      <EmptyState
        icon={Compass}
        title="Page not found"
        description="The page you're looking for doesn't exist or has moved."
        action={
          <>
            <Link to="/" className={buttonStyles({ size: "lg" })}>Back to home</Link>
            <Link to="/shop" className={buttonStyles({ size: "lg", variant: "outline" })}>Shop all</Link>
          </>
        }
      />
    </div>
  );
}
