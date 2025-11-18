"use client";

import { shortenAddress } from "@/lib/helper";
import { useAppKit, useAppKitAccount } from "@reown/appkit/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { Button, buttonVariants } from "../ui/button";
import { cn } from "@/lib/utils";
import { VariantProps } from "class-variance-authority";
type ButtonSize = VariantProps<typeof buttonVariants>["size"];
export default function ConnectWallet({ btnClassName, btnSize }: { btnClassName?: string, btnSize?: ButtonSize }) {
  const router = useRouter();
  const { open } = useAppKit();
  const { address, status } = useAppKitAccount();
  const lastStatus = useRef(status);

  const handleOpen = () => open();

  useEffect(() => {
    if (lastStatus.current === status) return;
    if (status === "connected") {
      document.cookie = "isConnected=true; path=/;";
      router.replace("/");
    }
    if (status === "disconnected") {
      document.cookie = "isConnected=; Max-Age=0; path=/;";
      router.replace("/auth");
    }
    lastStatus.current = status;
  }, [status, router]);

  return (
    <>
      {status === "connected" && address ? (
        <Button size={btnSize} className={cn(btnClassName)} onClick={handleOpen}>{shortenAddress(address, 4)}</Button>
      ) : (
        <Button size={btnSize} className={cn(btnClassName)} onClick={handleOpen}>Connect Wallet</Button>
      )}
    </>
  );
}
