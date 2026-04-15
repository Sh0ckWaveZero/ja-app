import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@ja-app/ui/components/avatar";
import { Button } from "@ja-app/ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@ja-app/ui/components/dropdown-menu";
import { Skeleton } from "@ja-app/ui/components/skeleton";
import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { authClient } from "@/lib/auth-client";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function UserMenu() {
  const navigate = useNavigate();
  const { data: session, isPending } = authClient.useSession();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || isPending) {
    return <Skeleton id="user-menu-skeleton" className="h-9 w-24" />;
  }

  if (!session) {
    return (
      <Link to="/login">
        <Button id="sign-in-button" variant="outline">Sign In</Button>
      </Link>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        id="user-menu-trigger"
        render={<Button variant="ghost" className="gap-2 px-2" />}
      >
        <Avatar id="user-avatar" className="size-6">
          {session.user.image && (
            <AvatarImage
              id="user-avatar-image"
              src={session.user.image}
              alt={session.user.name}
            />
          )}
          <AvatarFallback id="user-avatar-fallback">
            {getInitials(session.user.name)}
          </AvatarFallback>
        </Avatar>
        {session.user.name}
      </DropdownMenuTrigger>
      <DropdownMenuContent id="user-menu-content" className="bg-card">
        <DropdownMenuGroup id="user-menu-group">
          <DropdownMenuLabel id="user-menu-label">My Account</DropdownMenuLabel>
          <DropdownMenuSeparator id="user-menu-separator" />
          <DropdownMenuItem id="user-menu-email">{session.user.email}</DropdownMenuItem>
          <DropdownMenuItem
            id="user-menu-sign-out"
            variant="destructive"
            onClick={() => {
              authClient.signOut({
                fetchOptions: {
                  onSuccess: () => {
                    navigate({
                      to: "/",
                    });
                  },
                },
              });
            }}
          >
            Sign Out
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
