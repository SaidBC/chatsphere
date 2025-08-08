import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { DialogDescription, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { TabsContent } from "../ui/tabs";

export default function AccountTab() {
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
              <AvatarImage src={""} alt={""} />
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
            defaultValue="example@mail.com"
            disabled
          />
          <Button variant="outline">Update Email</Button>
        </div>
        <div className="grid grid-cols-[1fr_2fr_1fr] gap-4 border-b pb-4">
          <h3 className="font-bold text-sm">Username</h3>
          <Input
            type="text"
            placeholder="Enter your email"
            defaultValue="firoza"
            disabled
          />
          <Button variant="outline">Update Username</Button>
        </div>
        <div className="grid grid-cols-[1fr_2fr_1fr] gap-4 border-b pb-4">
          <h3 className="font-bold text-sm">Email Status </h3>
          <div>
            <div>
              <div className="flex items-center gap-2 text-green-700 bg-green-400 py-2 px-4 rounded-full max-w-40">
                <div className="w-3 h-3 rounded-full bg-green-700 "></div>
                <span className="text-sm font-bold">Email Verified</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Your email is verified. You can change it anytime.
            </p>
          </div>
          {/* <Button variant="outline">Update Username</Button> */}
        </div>

        <div className="grid grid-cols-[1fr_2fr_1fr] gap-4 border-b pb-4">
          <h3 className="font-bold text-sm">Account tier </h3>
          <div>Free</div>
          {/* <Button variant="outline">Update Username</Button> */}
        </div>
      </div>
    </TabsContent>
  );
}
