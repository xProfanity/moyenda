import React from "react";
import { ClerkProvider } from "@clerk/nextjs";

import Sidebar from "@/components/Sidebar";

import "../globals.css";
import { Metadata } from "next";

interface AdminLayoutProps {
  children: Readonly<React.ReactNode>;
}

export const metadata: Metadata = {
  title: "Moyenda - Admin",
  description: "Manage moyenda products on the dashboard!",
  icons: {
    icon: "/logo.png",
  },
};

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <ClerkProvider>
      <html>
        <body>
          <div className="flex min-h-screen w-full mx-auto flex-1 flex-col md:flex-row overflow-hidden rounded-md border border-neutral-200 bg-gray-100 ">
            <Sidebar />
            <main>{children}</main>
          </div>
        </body>
      </html>
    </ClerkProvider>
  );
}
