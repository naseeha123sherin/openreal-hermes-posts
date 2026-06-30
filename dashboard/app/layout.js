import "./globals.css";

export const metadata = {
  title: "OpenReal Marketing Command Center",
  description:
    "Institutional command center for the Hermes/Paperclip marketing automation system.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="grid-3d" />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
