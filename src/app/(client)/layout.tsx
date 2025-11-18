import Topnav from "@/components/navbar/topnav";

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex">
      <div className="w-24 sticky top-0 border-r h-screen shrink-0">SIDE</div>
      <div className="flex-1 w-full">
        <Topnav />
        <main>
          {children}
        </main>
      </div>
    </div>
  );
}
