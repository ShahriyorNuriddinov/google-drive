import Header from '@/components/shared/header';
import Sidebar from '@/components/shared/sidebar';
import React from 'react'

const Rootlayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div>
      <Header />
      <Sidebar />
      <main className="w-full min-h-[90vh] relative top-[10vh] pl-72 p-4 bg-[#F6F9FC] dark:bg-[#1F1F1F]">
        <div className="h-[85vh] p-8 rounded-md bg-white dark:bg-black ml-4">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Rootlayout