import NavBar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <NavBar />

      {/* Added overflow-hidden to prevent the whole page from scrolling */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        {/* Added overflow-y-auto so only the main content scrolls */}
        <main className="flex-1 overflow-y-auto bg-white dark:bg-gray-950 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
