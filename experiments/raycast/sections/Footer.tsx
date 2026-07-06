import { Container } from "@/components/ui/Container";

const productLinks = ["Features", "Pricing", "Integrations", "Changelog"];
const companyLinks = ["About", "Blog", "Careers", "Press"];
const supportLinks = ["Docs", "Contact", "Status", "Community"];

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="col-span-2 md:col-span-1">
            <span className="text-[14px] font-medium text-ink">Flowboard</span>
            <p className="mt-2 text-[13px] leading-[1.35] text-ink-mute max-w-[180px]">
              Move work from start to finish — in one place.
            </p>
          </div>
          <div>
            <h4 className="text-[12px] font-medium text-ink-mute uppercase tracking-[0.5px] mb-3">Product</h4>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[13px] text-ink-mute hover:text-ink transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[12px] font-medium text-ink-mute uppercase tracking-[0.5px] mb-3">Company</h4>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[13px] text-ink-mute hover:text-ink transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[12px] font-medium text-ink-mute uppercase tracking-[0.5px] mb-3">Support</h4>
            <ul className="space-y-2">
              {supportLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[13px] text-ink-mute hover:text-ink transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-[12px] text-ink-mute">
            &copy; 2026 Flowboard, Inc. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
