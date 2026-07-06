import { Container } from "@/components/ui/Container";

const productLinks = ["Features", "Pricing", "Integrations", "Changelog"];
const companyLinks = ["About", "Blog", "Careers", "Press"];
const supportLinks = ["Docs", "Contact", "Status", "Community"];

export function Footer() {
  return (
    <footer className="border-t border-divider py-16">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <span className="text-base text-ink">Flowboard</span>
            <p className="mt-2 text-sm leading-[1.4] text-ink-muted max-w-[200px]">
              Move work from start to finish — in one place.
            </p>
          </div>
          <div>
            <h4 className="text-[11px] font-semibold text-ink-muted uppercase tracking-[0.3px] mb-4">Product</h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-ink-secondary hover:text-ink transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-semibold text-ink-muted uppercase tracking-[0.3px] mb-4">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-ink-secondary hover:text-ink transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-semibold text-ink-muted uppercase tracking-[0.3px] mb-4">Support</h4>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-ink-secondary hover:text-ink transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-divider text-center">
          <p className="text-sm text-ink-muted">
            &copy; 2026 Flowboard, Inc. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
