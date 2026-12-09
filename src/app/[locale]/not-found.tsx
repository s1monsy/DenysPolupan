import { Footer } from "@/components/layout/Footer";
import { NotFoundPage } from "@/components/pages/NotFoundPage";

export default function NotFound() {
  return (
    <>
      <main id="home" className="flex flex-1 flex-col">
        <NotFoundPage />
      </main>
      <Footer />
    </>
  );
}
