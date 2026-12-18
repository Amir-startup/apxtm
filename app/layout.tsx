import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "APEX TEAM — Official Esports Roster & Match Hub",
  description:
    "Официальный сайт команды APEX TEAM: основной состав (5+2), академия (5+2), таблица игроков с MVP и расписание матчей.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-[#060608] text-zinc-100 selection:bg-[#ff1a24] selection:text-white">
        {children}
      </body>
    </html>
  );
}
