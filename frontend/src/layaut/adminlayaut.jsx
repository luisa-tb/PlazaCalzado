import { Outlet } from "react-router-dom";
import Topbar from "./topbar";
import Footer from "./foorter";
import Sidebar from "./sidebar";

export default function AdminLayout() {
  return (
    <div className="flex h-screen">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col bg-white">
        <Topbar />

        <main className="flex-1 overflow-y-auto bg-slate-100 p-6">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}
