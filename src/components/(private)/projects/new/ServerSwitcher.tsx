"use client";

import * as React from "react";
import { ChevronsUpDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface ServerSwitcherProps {
  servers: {
    location: string;
    flag: string;
  }[];
}

export default function ServerSwitcher({ servers }: ServerSwitcherProps) {
  const [activeServer, setActiveServer] = React.useState(servers[0]);

  if (!activeServer) {
    return null;
  }

  return (
    <div>
      <div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="lg" variant="outline">
              <Avatar className="h-6 w-6 rounded-none">
                <AvatarImage
                  src={activeServer.flag}
                  alt={activeServer.location}
                />
                <AvatarFallback className="">SP</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">
                  {activeServer.location}
                </span>
              </div>
              <ChevronsUpDown className="ml-auto" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="rounded-lg"
            align="start"
            sideOffset={4}
          >
            <DropdownMenuLabel className="text-muted-foreground text-xs">
              Servers
            </DropdownMenuLabel>
            {servers.map((server) => (
              <DropdownMenuItem
                key={server.location}
                onClick={() => setActiveServer(server)}
                className="gap-2 p-2"
              >
                <Avatar className="h-6 w-6 rounded-none">
                  <AvatarImage
                    src={activeServer.flag}
                    alt={activeServer.location}
                  />
                  <AvatarFallback className="">SP</AvatarFallback>
                </Avatar>
                {server.location}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
