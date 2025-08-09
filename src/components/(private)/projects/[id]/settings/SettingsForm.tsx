"use client";

import ErrorText from "@/components/ErrorText";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Merge } from "@/types";
import { Project } from "@prisma/client";
import { useForm } from "react-hook-form";

interface SettingsFormProps {
  project: Merge<Project, { createdAt: string }>;
}

export default function SettingsForm({ project }: SettingsFormProps) {
  const {
    handleSubmit,
    register,
    formState: { errors, isLoading },
    setError,
  } = useForm();
  return (
    <form>
      <div className="grid gap-6">
        <div className="grid grid-cols-[1fr_2fr_1fr] gap-4 border-b pb-4">
          <h3 className="font-bold text-sm">Project Id</h3>
          <span>{project.id}</span>
        </div>
        <div className="grid grid-cols-[1fr_2fr_1fr] gap-4 border-b pb-4">
          <h3 className="font-bold text-sm">Project Name</h3>
          <Input
            id="name"
            type="text"
            placeholder="My first token"
            defaultValue={project.name}
            disabled
          />
          <Button type="button" variant="outline">
            Update Name
          </Button>
        </div>
        <div className="grid grid-cols-[1fr_2fr_1fr] gap-4 border-b pb-4">
          <h3 className="font-bold text-sm">Project Description</h3>
          <Textarea
            id="name"
            placeholder="this project is for ....."
            defaultValue={project.description || ""}
            disabled
          />
          <Button type="button" variant="outline">
            Update Description
          </Button>
        </div>
        <div className="grid grid-cols-[1fr_2fr_1fr] gap-4 border-b pb-4">
          <h3 className="font-bold text-sm">Project Server</h3>
          <span>Spain - Seville</span>
        </div>
        <div className="grid grid-cols-[1fr_2fr_1fr] gap-4 border-b pb-4">
          <h3 className="font-bold text-sm">Status</h3>
          <span className="text-green-500 text-sm font-bold">Active</span>
        </div>
        <div className="grid grid-cols-[1fr_2fr_1fr] gap-4 border-b pb-4">
          <h3 className="font-bold text-sm">Created at</h3>
          <p>{new Date(project.createdAt).toLocaleDateString()}</p>
        </div>
        <Button type="button" className="ml-auto" variant="destructive">
          Delete
        </Button>
      </div>
    </form>
  );
}
