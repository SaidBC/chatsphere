interface FeatureItemProps {
  icon: React.ReactNode;
  name: string;
  description: string;
}

export default function FeatureItem({
  icon,
  name,
  description,
}: FeatureItemProps) {
  return (
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-accent-1 to-accent-2 rounded-lg opacity-0 group-hover:opacity-100 transition duration-300 blur-sm"></div>

      <div className="relative bg-card p-6 rounded-lg border border-gray-700 group-hover:border-transparent transition duration-300">
        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-secondary text-white mb-5 group-hover:bg-gradient-to-r group-hover:from-accent-1 group-hover:to-accent-2 transition duration-300">
          {icon}
        </div>
        <div>
          <h2 className="text-lg leading-6 font-medium mb-2">{name}</h2>
          <p className="text-base text-gray-300">{description}</p>
        </div>
      </div>
    </div>
  );
}
