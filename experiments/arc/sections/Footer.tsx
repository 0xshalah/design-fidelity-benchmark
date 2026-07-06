import { Container } from "@/components/ui/Container";

const productLinks = ["Features", "Pricing", "Integrations", "Changelog"];
const companyLinks = ["About", "Blog", "Careers", "Press"];
const supportLinks = ["Docs", "Contact", "Status", "Community"];

export function Footer() {
  return (
    <footer className="border-t border-hairline py-16">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <span className="text-lg font-semibold text-ink">Flowboard</span>
            <p className="mt-3 text-[13px] font-medium leading-[1.4] text-ink-mute max-w-[200px]">
              Move work from start to finish — in one place.
            </p>
          </div>
          <div>
            <h4 className="text-[13px] font-medium text-ink mb-4">Product</h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[13px] font-medium text-ink-mute hover:text-ink transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[13px] font-medium text-ink mb-4">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[13px] font-medium text-ink-mute hover:text-ink transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[13px] font-medium text-ink mb-4">Support</h4>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[13px] font-medium text-ink-mute hover:text-ink transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-hairline text-center">
          <p className="text-[13px] font-medium text-ink-mute">
            &copy; 2026 Flowboard, Inc. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
