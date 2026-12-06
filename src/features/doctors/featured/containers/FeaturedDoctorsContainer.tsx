"use client";
import useFeaturedDoctors from "@/hooks/useFeaturedDoctors";
import FeaturedDoctorsView from "../components/FeaturedDoctorsView";
export default function FeaturedDoctorsContainer() {
  const model = useFeaturedDoctors();
  return <FeaturedDoctorsView {...model} />;
}
