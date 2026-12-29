import BottomNav from "@/components/BottomNav";
import SidebarWaves from "@/components/layouts/SidebarWaves";
import NavBarLaptop from "@/components/NavBarLaptop";
import NavBarMobile from "@/components/NavBarMobile";
import Sidebar from "@/components/Sidebar";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="  min-h-screen lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="hidden lg:block sticky top-0 left-0 h-screen overflow-y-auto  border-r ">
        <Sidebar />
        <SidebarWaves />
      </aside>

      <div className="flex flex-col gap-0 lg:gap-2">
        <NavBarMobile />
        <NavBarLaptop />
        <main className="px-0 lg:px-4 py-4 pb-10 lg:pb-4  overflow-y-scroll">
          {children}
        </main>
      </div>

      <div className="w-full block lg:hidden fixed bottom-8 px-4 ">
        <BottomNav />
      </div>
    </div>
  );
};

export default MainLayout;
