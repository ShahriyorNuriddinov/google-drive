import { auth } from "@clerk/nextjs/server";
import Image from "next/image";
import { ModeToggle } from "./mode-toogle";
import { HelpCircle, Settings } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { SignedIn, SignInButton, SignUpButton, UserButton,} from "@clerk/nextjs";
import UserBox from "./user-box";

const Header = async () => {
  const { userId } = await auth();

  return (
    <div className="h-[10vh] fixed top-0 left-0 right-0 z-30 bg-[#F6F9FC] dark:bg-[#1F1F1F] border-b">
      <div className="flex items-center justify-between my-4 mx-6">
        <div className="flex items-center">
          <Image src="/google.svg" width={40} height={40} alt="Logo" />
          <span className="pl-2 text-[22px] opacity-75">Drive</span>
        </div>
        <div className="flex items-center space-x-2">
          <ModeToggle />
          <div
            className="p-2 hover:bg-secondary rounded-full transition"
            role="button"
          >
            <HelpCircle className="w-5 h-5" />
          </div>
          <div
            className="p-2 hover:bg-secondary rounded-full transition"
            role="button"
          >
            <Settings className="w-5 h-5" />
          </div>
          {userId ? (
            <UserBox />
          ) : (
            <Avatar className="cursor-pointer">
              <AvatarFallback>Sb</AvatarFallback>
            </Avatar>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
