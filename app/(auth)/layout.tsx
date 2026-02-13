import Header from "@/components/shared/header";
import Sidebar from "@/components/shared/sidebar";
import { ChildrenProps } from "@/types";
const Authlayout = async ({ children }: ChildrenProps) => {
  return (
    <div className="relative">
      <div className="absolute z-30 inset-0 w-screen bg-black/50" />
      <Header />
      <Sidebar />
      <main className="flex items-center justify-center h-[90vh] w-full z-50 relative">
        {children}
      </main>
    </div>
  );
};

export default Authlayout;
