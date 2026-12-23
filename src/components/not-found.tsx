import { Link } from "@tanstack/react-router";

import { StatusPage } from "#/components/status-page";
import { buttonVariants } from "#/components/ui/button";

export default function NotFound() {
  return (
    <StatusPage title={"Page Not Found"} description={"The page you are looking for does not exist."}>
      <Link to={"/"} className={buttonVariants({ size: "lg" })}>
        Back to Home
      </Link>
    </StatusPage>
  );
}
