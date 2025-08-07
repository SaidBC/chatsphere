"use client";
import ErrorText from "@/components/ErrorText";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import createProjectSchema from "@/lib/schemas/createProjectSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import ServerSwitcher from "./ServerSwitcher";
import { Button } from "@/components/ui/button";
import z from "zod";
import apiAxios from "@/lib/apiAxios";
import { CreateProjectResponse, FieldsErrorResponse } from "@/types";
import { AxiosError, isAxiosError } from "axios";
import { createProjectAction } from "@/lib/actions";
import SuccessText from "@/components/SuccessText";

const servers = [
  {
    location: "Spain - Seville",
    flag: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Flag_of_Spain.svg",
  },
];

export default function CreateProjectForm() {
  const {
    handleSubmit,
    register,
    formState: { errors, isLoading, isSubmitSuccessful },
    setError,
  } = useForm({
    resolver: zodResolver(createProjectSchema),
  });
  const onSubmit = async function (data: z.output<typeof createProjectSchema>) {
    try {
      const { success, field, message } = await createProjectAction(data);
      if (!success) return setError(field, { message: message });
    } catch (error) {
      setError("root", { message: "Unexpected error occurs" });
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col gap-6">
        <div className="grid gap-2">
          <Label htmlFor="workspace">Workspace</Label>
          <Input
            defaultValue="My workspace"
            disabled
            id="workspace"
            type="text"
            placeholder="m@example.com"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="name">Project's name</Label>
          <Input {...register("name")} id="name" type="text" />
          {errors.name && (
            <ErrorText message={errors.name.message || "Invalid email"} />
          )}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="server">Project's deployed server</Label>
          <ServerSwitcher servers={servers} />
          <input type="hidden" />
        </div>
        <Button disabled={isLoading} type="submit" className="self-end ">
          Create Project
        </Button>
        {errors.root && (
          <ErrorText
            message={errors.root.message || "Unexpected error occurs"}
          />
        )}

        {isSubmitSuccessful && (
          <SuccessText
            className="font-bold"
            message="Project created successfully"
          />
        )}
      </div>
    </form>
  );
}
