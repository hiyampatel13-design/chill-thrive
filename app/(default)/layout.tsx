import DefaultClient from "./default-client";

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DefaultClient>{children}</DefaultClient>;
}
