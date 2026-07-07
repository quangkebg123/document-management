import MswProvider from "../src/providers/mswProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <h1>Quang ke</h1>

        {children}
      </body>
    </html>
  );
}
