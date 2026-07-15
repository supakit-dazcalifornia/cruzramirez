import { Cog, House, LogOut, Users } from "lucide-react";
import Link from "next/link";

import { logoutAction } from "@/app/(auth)/actions";
import { verifySession } from "@/lib/auth/dal";

export default async function Sidebar() {
    const session = await verifySession();

    const MenuItems = [
        { name: "Dashboard", href: "/dashboard", icon: House },
        { name: "Employees", href: "/dashboard/emlpoyee", icon: Users },
        { name: "Settings", href: "/settings", icon: Cog },
    ];

    return (
        <div className="flex flex-col w-64 h-full bg-gray-100 dark:bg-gray-900">
            <div className="flex flex-col items-center justify-center h-16 bg-gray-200 dark:bg-gray-800">
                <div className="text-lg font-semibold text-gray-900 dark:text-white">Sidebar</div>
            </div>
            <div className="flex flex-col flex-1">
                {MenuItems.map((item, a) => (
                    <Link key={a} href={item.href} className="flex items-center p-4 text-gray-700 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-800">
                        <item.icon className="w-5 h-5 mr-3" />
                        <span>{item.name}</span>
                    </Link>
                ))}
            </div>
            <div className="border-t border-gray-200 p-4 dark:border-gray-800">
                <div className="mb-2 text-xs text-gray-500 dark:text-gray-400">
                    {session.name} &middot; {session.role}
                </div>
                <form action={logoutAction}>
                    <button
                        type="submit"
                        className="flex w-full items-center text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
                    >
                        <LogOut className="w-5 h-5 mr-3" />
                        <span>Logout</span>
                    </button>
                </form>
            </div>
        </div>
    );
}
