"use client";
import { dark, shadesOfPurple } from "@clerk/themes";
import { SignIn } from "@clerk/nextjs";
import { useTheme } from "next-themes";

export default function page() {
  const { resolvedTheme } = useTheme();
  return (
    <SignIn
      appearance={{
        baseTheme: resolvedTheme === "dark" ? dark : shadesOfPurple,
      }}
    />
  );
}
