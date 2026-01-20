import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function HeroNav() {
  return (
    <div className="h-20 w-full relative">
      <div className="max-w-7xl mx-auto h-full flex flex-row justify-between items-center">
        <Link href="/">
          <Image src="/fulllogo.png" alt="logo icon" width={120} height={50} />
        </Link>

        <nav>
          <ul>
            <li className="alfa-slab text-red-500">nav</li>
          </ul>
        </nav>

        <div>icons</div>
      </div>
    </div>
  );
}
