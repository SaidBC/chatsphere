import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import Link from "next/link";

interface ProjectCardProps {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
}

export default function ProjectCard({
  id,
  createdAt,
  name,
  description,
}: ProjectCardProps) {
  return (
    <Link className="h-full" href={"/projects/" + id}>
      <Card className="h-full">
        <CardHeader>
          <CardDescription>{id}</CardDescription>
        </CardHeader>
        <CardContent>
          <h2 className="text-2xl font-bold">{name}</h2>
          <p>{description}</p>
        </CardContent>
        <CardFooter className="gap-4 justify-between">
          <div>
            <span className="text-green-500 text-sm font-bold">Active</span>
          </div>
          <p className="text-xs">
            Created at : {new Date(createdAt).toLocaleDateString()}
          </p>
        </CardFooter>
      </Card>
    </Link>
  );
}
