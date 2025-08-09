import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Merge } from "@/types";
import { Project } from "@prisma/client";
import SettingsForm from "./SettingsForm";

interface SettingsCardProps {
  project: Merge<Project, { createdAt: string }>;
}

export default function SettingsCard({ project }: SettingsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Settings</CardTitle>
        {/* <CardDescription>
          .
        </CardDescription> */}
      </CardHeader>
      <CardContent className="pt-8">
        <SettingsForm project={project} />
      </CardContent>
    </Card>
  );
}
