import { Suspense } from "react";
import GoogleProfilePage from "./profile_page";

export default function GoogleProfileManager() {
  return (
    <>
      <Suspense>
        <GoogleProfilePage />
      </Suspense>
    </>
  );
}
