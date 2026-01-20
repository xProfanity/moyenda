"use client";

import React, { useState } from "react";
import { Sidebar as SideBar, SidebarBody } from "./ui/sidebar";
import Image from "next/image";
import Link from "next/link";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  const handleSetOpen = () => setIsOpen(!isOpen);

  return (
    <section>
      <Link href={"/"}>This is a link</Link>
    </section>
  );
}
