"use client";
import { useSession } from "next-auth/react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { DialogDescription, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { TabsContent } from "../ui/tabs";
import EmailStatus from "./EmailStatus";

export default function AccountTab() {
  const session = useSession();
  if (session.status === "unauthenticated" || !session.data)
    return <>You must be logged in to see this page</>;

  const user = session.data.user;
  return (
    <TabsContent value="account">
      <div className="grid gap-2 my-4">
        <DialogTitle>Account Settings</DialogTitle>
        <DialogDescription>
          Manage your account settings and preferences.
        </DialogDescription>
      </div>
      <div className="grid gap-4">
        <div className="grid grid-cols-[1fr_2fr_1fr] gap-4 border-b pb-4">
          <h3 className="font-bold text-sm">Profile</h3>
          <div>
            <Avatar className="h-8 w-8 rounded-lg ">
              <AvatarImage src={"/next.svg"} alt={user.username} />
              <AvatarFallback className="rounded-lg">CN</AvatarFallback>
            </Avatar>
          </div>
          <Button variant="outline">Update Profile</Button>
        </div>
        <div className="grid grid-cols-[1fr_2fr_1fr] gap-4 border-b pb-4">
          <h3 className="font-bold text-sm">Email</h3>
          <Input
            type="email"
            placeholder="Enter your email"
            defaultValue={user.email || ""}
            disabled
          />
          <Button variant="outline">Update Email</Button>
        </div>
        <div className="grid grid-cols-[1fr_2fr_1fr] gap-4 border-b pb-4">
          <h3 className="font-bold text-sm">Username</h3>
          <Input
            type="text"
            placeholder="Enter your email"
            defaultValue={user.username}
            disabled
          />
          <Button variant="outline">Update Username</Button>
        </div>
        <EmailStatus verified={Boolean(user.emailVerified)} />
        <div className="grid grid-cols-[1fr_2fr_1fr] gap-4 border-b pb-4">
          <h3 className="font-bold text-sm">Account tier </h3>
          <div>Free</div>
        </div>
      </div>
    </TabsContent>
  );
}
