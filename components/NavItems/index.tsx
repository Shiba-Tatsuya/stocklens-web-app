import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { NAV_ITEMS } from "@/lib/constants";
const NavItems = () => {
  const pathname: string = usePathname();
  const isActive = (path: string) => {
    if (path === "/") return pathname === path;
    return pathname.startsWith(path);
  };

  return (
    <ul className="flex flex-col sm:flex-row p-2 gap-3 sm:gap-10 font-medium">
      {NAV_ITEMS.map((item) => (
        <li key={item.title} className="cursor-pointer text-sm">
          <Link
            className={`hover:text-yellow-500 transition-colors ${
              isActive(item.href) ? "text-gray-100" : ""
            }`}
            href={item.href}
          >
            {item.title}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default NavItems;
