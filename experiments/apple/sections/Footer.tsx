import { Container } from "@/components/ui/Container";

const productLinks = ["Features", "Pricing", "Integrations", "Changelog"];
const companyLinks = ["About", "Blog", "Careers", "Press"];
const supportLinks = ["Docs", "Contact", "Status", "Community"];

export function Footer() {
  return (
    <footer className="bg-canvas-parchment py-16">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <span className="text-[17px] font-semibold text-ink">Flowboard</span>
            <p
              className="mt-3 text-[12px] leading-[1.0] text-ink-muted-48 max-w-[200px]"
              style={{ letterSpacing: "-0.12px" }}
            >
              Move work from start to finish — in one place.
            </p>
          </div>
          <div>
            <h4
              className="text-[14px] font-semibold leading-[1.29] text-ink mb-4"
              style={{ letterSpacing: "-0.224px" }}
            >
              Product
            </h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[17px] leading-[2.41] text-ink-muted-80 hover:text-ink transition-colors duration-150"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4
              className="text-[14px] font-semibold leading-[1.29] text-ink mb-4"
              style={{ letterSpacing: "-0.224px" }}
            >
              Company
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[17px] leading-[2.41] text-ink-muted-80 hover:text-ink transition-colors duration-150"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4
              className="text-[14px] font-semibold leading-[1.29] text-ink mb-4"
              style={{ letterSpacing: "-0.224px" }}
            >
              Support
            </h4>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[17px] leading-[2.41] text-ink-muted-80 hover:text-ink transition-colors duration-150"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-hairline text-center">
          <p
            className="text-[12px] leading-[1.0] text-ink-muted-48"
            style={{ letterSpacing: "-0.12px" }}
          >
            &copy; 2026 Flowboard, Inc. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
