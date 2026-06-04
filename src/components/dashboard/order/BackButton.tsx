"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const BackButton = () => {
  const router = useRouter();
  return (
    <button 
      onClick={() => router.back()}
      className="p-2 hover:bg-zinc-100 rounded-full transition-colors"
    >
      <ArrowLeft className="h-5 w-5" />
    </button>
  );
};

export default BackButton;
