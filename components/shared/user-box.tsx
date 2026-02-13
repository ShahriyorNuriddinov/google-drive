"use client";
import { useClerk, UserButton, useUser } from "@clerk/nextjs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Avatar, AvatarImage } from "../ui/avatar";
import { useRouter } from "next/navigation";

const UserBox = () => {
  const { user } = useUser();
  const { signOut } = useClerk();
  const router = useRouter();
  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div className="" role="button">
            <Avatar>
              <AvatarImage src={user?.imageUrl} />
            </Avatar>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="w-80"
          align="center"
          alignOffset={11}
          forceMount
        >
          <div className="flex flex-col space-y-4 p-2">
            <p className="text-xs font-medium leading-none text-muted-foreground">
              {user?.emailAddresses[0].emailAddress}
            </p>
            <div className="flex  items-center gap-x-2">
              <div className="rounded-md bg-secondary p-1">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user?.imageUrl} />
                </Avatar>
              </div>
              <div className="space-y-1">
                <p className="text-sm line-clamp-1">{user?.fullName}</p>
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              asChild
              className="w-full cursor-pointer text-muted-foreground"
              onClick={() => signOut(() => router.push("/sign-in"))}
            >
              <div className="" role="button">
                Log out
              </div>
            </DropdownMenuItem>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default UserBox;
