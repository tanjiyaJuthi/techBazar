"use client";

import { getInitials } from "@/app/lib/helper/helper.js";
import { authClient, useSession } from "../../lib/auth-client";
import {
  Button,
  Input,
  Dropdown,
  Avatar,
  Label
} from "@heroui/react";
import { Menu, Bell } from "lucide-react";
import { useRouter } from "next/navigation";
import { BiLogOut } from "react-icons/bi";
import Link from "next/link";
import { MdDashboard } from "react-icons/md";
import { CgProfile } from "react-icons/cg";

export default function TopNav({ collapsed, setCollapsed }) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;
  
  const handleSignOut = async () => {
    await authClient.signOut();
  };

  return (
    <header className="h-16 bg-black text-white border-b flex items-center justify-between px-4">
      {/* LEFT */}
      <div className="flex items-center gap-3">
        <Button
          isIconOnly
          variant="light"
          className="md:hidden"
          onPress={() => setCollapsed(!collapsed)}
        >
          <Menu />
        </Button>

        <Input placeholder="Search..." className="w-64 hidden md:flex" />
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3">
        <Button isIconOnly variant="light">
          <Bell />
        </Button>

        <Dropdown>
          {user && (
            <div className="hidden items-center gap-4 md:flex">
              <Dropdown>
                <Dropdown.Trigger className="rounded-full">
                  <Avatar size="sm" aria-label="Menu">
                    <Avatar.Image
                      referrerPolicy="no-referrer"
                      alt="John Doe"
                      src={user?.image}
                    />
                    <Avatar.Fallback>{user.name.charAt(0)}</Avatar.Fallback>
                  </Avatar>
                </Dropdown.Trigger>
                <Dropdown.Popover>
                  <div className="px-3 pt-3 pb-1">
                    <div className="flex items-center gap-2">
                      <Avatar size="sm">
                        <Avatar.Image alt={user?.name} src={user?.image} />
                        <Avatar.Fallback delayMs={600}>JD</Avatar.Fallback>
                      </Avatar>
                      <div className="flex flex-col gap-0">
                        <p className="text-sm leading-5 font-medium">
                          {user?.name}
                        </p>
                        <p className="text-xs leading-none text-muted">
                          {user?.email}
                        </p>
                      </div>
                    </div>
                  </div>
                  <Dropdown.Menu
                    onAction={(key) => console.log(`Selected: ${key}`)}
                  >
                    <Dropdown.Item id="new-file" textValue="New file">
                      <Link
                        className="flex items-center gap-2"
                        href={`/dashboard/${user?.role}`}
                      >
                        <MdDashboard />
                        <Label>Dashboard</Label>
                      </Link>
                    </Dropdown.Item>

                    <Dropdown.Item id="copy-link" textValue="Copy link">
                      <CgProfile />
                      <Label>Profile</Label>
                    </Dropdown.Item>

                    <Dropdown.Item
                      id="delete-file"
                      textValue="Delete file"
                      variant="danger"
                      onClick={handleSignOut}
                    >
                      <BiLogOut />
                      <Label>Logout</Label>
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown.Popover>
              </Dropdown>
            </div>
          )}
        </Dropdown>
      </div>
    </header>
  );
}