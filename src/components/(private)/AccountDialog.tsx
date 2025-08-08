import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import AccountTab from "./AccountTab";

export default function AccountDialog({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Dialog>
      <VisuallyHidden>
        <DialogTitle>Account & Prefences Settings</DialogTitle>
      </VisuallyHidden>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="min-w-3xl backdrop:bg-black">
        <Tabs>
          <TabsList>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          <AccountTab />
          <TabsContent value="settings">
            <DialogTitle>Settings</DialogTitle>
            <DialogDescription>
              Adjust your application settings and preferences.
            </DialogDescription>
            {/* Settings content goes here */}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
