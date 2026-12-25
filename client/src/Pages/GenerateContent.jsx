import Navbar from "@/components/Navbar";
import { FileText, Film, Play } from "lucide-react";
import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";

const tools = [
  {
    title: "Blog Generator",
    icon: FileText,
    type: "BLOG",
  },
  {
    title: "YouTube Description",
    icon: Play,
    type: "YOUTUBE_DESCRIPTION",
  },
  {
    title: "Social Captions",
    icon: Film,
    type: "SOCIAL_CAPTION",
  },
];

function GenerateContent({ onLogout }) {
  const [searchParams] = useSearchParams();

  const [type, setType] = useState(searchParams.get("type") || "BLOG");

  return (
    <div className="min-h-screen bg-background">
      <Navbar setUser={onLogout} />

      <main className=""></main>
    </div>
  );
}

export default GenerateContent;
