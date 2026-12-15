import { SiteShell, siteMetadata } from "@/components/SiteShell";
export const metadata = siteMetadata;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteShell thai>{children}</SiteShell>;
}
