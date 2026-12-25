import SidebarWaves from "@/components/layouts/SidebarWaves";
import Sidebar from "@/components/Sidebar";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="  min-h-screen lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="hidden lg:block stick top-0 left-0 h-screen overflow-y-auto border-r  ">
        <Sidebar />
        <SidebarWaves />
      </aside>

      <div className="flex flex-col gap-2">
        <p>Navbar</p>
        <main className="px-2 py-2 pb-10 lg:pb-4">{children}</main>
      </div>

      <div className="block lg:hidden fixed bottom-8 px-4">
        <h1>Bottom Nav For mobile</h1>
      </div>
    </div>
  );
};

export default MainLayout;
