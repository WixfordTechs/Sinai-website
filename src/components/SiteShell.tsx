import Header from "./site/Header";
import Footer from "./site/Footer";
import CtaBand from "./site/CtaBand";
import WhatsAppFab from "./WhatsAppFab";

// Shared frame for every public page: header, content, closing CTA, footer, WhatsApp button.
// `solidNav` is kept for older callers; the new header is always solid.
export default function SiteShell({ children, cta = true }: { children: React.ReactNode; cta?: boolean; solidNav?: boolean }) {
  return (
    <div className="site">
      <Header />
      <main>
        {children}
        {cta && <CtaBand />}
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
