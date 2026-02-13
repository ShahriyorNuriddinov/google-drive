import React from "react";
import { Button } from "../ui/button";
import { Clock5, Cloud, Plus, Star, Tablet, Trash } from "lucide-react";
import { Progress } from "../ui/progress";
import Link from "next/link";
import Item from "./item";
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTrigger } from "../ui/popover";
import PopoverAction from "./popoveraction";

const Sidebar = () => {
  const sidebarItems = [
    {
      label: "My Drive",
      icon: Tablet,
      path: "/my-drive",
    },
    {
      label: "starred",
      icon: Star,
      path: "/starred",
    },
    {
      label: "Recent",
      icon: Clock5,
      path: "/recent",
    },
    {
      label: "Trash",
      icon: Trash,
      path: "/trash",
    },
    {
      label: "storage",
      icon: Cloud,
      path: "/cloud",
    },
  ];
  return (
    <div className="h-[90vh] w-72 fixed top-[10vh] left-0 z-30 bg-[#F6F9FC] dark:bg-[#1f1f1f] border-r">
      <div className="flex flex-col p-3">
        <Popover>
          <PopoverTrigger asChild>
            <Button className="flex items-center gap-1 cursor-pointer py-4 w-fit rounded-full">
              <Plus />
              <span>New</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent>
            <PopoverAction/>
          </PopoverContent>
        </Popover>
        <div className="flex- flex-col space-y-6 mt-8">
          {sidebarItems.map((link) => (
            <Link href={link.path} key={link.path}>
              <Item icon={link.icon} label={link.label} />
            </Link>
          ))}

          <div className="flex flex-col space-y-2 mx-4">
            <Progress className="h-2" value={30} />
            <span>20 MB of 1.5 Gb used</span>
            <Button className="rounded-full" variant={"outline"}>
              Get more storage
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
