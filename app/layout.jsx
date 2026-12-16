import "../src/index.css";
import SiteShell from "../src/Component/SiteShell";

export const metadata = {
  title: "Muktar Adamu | Product Designer & Developer",
  description: "Portfolio of Muktar Adamu.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
