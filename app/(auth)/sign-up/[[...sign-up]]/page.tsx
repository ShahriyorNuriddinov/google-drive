"use client";
import { dark, shadesOfPurple } from "@clerk/themes";
import { SignUp } from "@clerk/nextjs";
import { useTheme } from "next-themes";
import { use } from "react";

export default function page() {
  const { resolvedTheme } = useTheme();
  return (
    <SignUp
      appearance={{
        baseTheme: resolvedTheme === "dark" ? dark : shadesOfPurple,
      }}
    />
  );
}
