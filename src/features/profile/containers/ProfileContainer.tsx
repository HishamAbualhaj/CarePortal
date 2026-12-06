"use client";
import Header from "@/components/layouts/Landing/Header";
import PageShell from "@/components/layouts/PageShell";
import useProfile from "@/hooks/useProfile";
import ProfileView from "../components/ProfileView";
export default function ProfileContainer() {
  const model = useProfile();
  return (
    <PageShell header={<Header />}>
      <ProfileView {...model} />
    </PageShell>
  );
}
