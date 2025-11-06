import DashboardNavbar from "@/components/dashboard/common/navbar";
import DashboardSideBar from "@/components/dashboard/ui_components/dashboardSidebar";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <DashboardNavbar />
      <div className="flex flex-1 overflow-hidden">
        <DashboardSideBar />
        <main className="flex-1 overflow-y-auto bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
