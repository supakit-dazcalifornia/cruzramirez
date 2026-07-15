import { verifySession } from "@/lib/auth/dal";

import { AvatarForm } from "./avatar-form";

export default async function Settings() {
  const session = await verifySession();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your profile.</p>
      </div>
      <AvatarForm name={session.name} avatarUrl={session.avatarUrl} />
    </div>
  );
}
