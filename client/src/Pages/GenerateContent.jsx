import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Check, Copy, FileText, Film, Play, Sparkles } from "lucide-react";
import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../../api";

const tools = [
  {
    title: "Blog Generator",
    icon: FileText,
    id: "BLOG",
  },
  {
    title: "YouTube Description",
    icon: Play,
    id: "YOUTUBE_DESCRIPTION",
  },
  {
    title: "Social Captions",
    icon: Film,
    id: "SOCIAL_CAPTION",
  },
];

function GenerateContent({ onLogout }) {
  const [searchParams] = useSearchParams();

  const [type, setType] = useState(searchParams.get("type") || "BLOG");
  const [topic, setTopic] = useState("");
  const [keywords, setKeywords] = useState("");
  const [instructions, setInstructions] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [generateContent, setGenerateContent] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();

    if (!topic.trim()) return;
    setLoading(true);
    setError("");
    setGenerateContent(null);
    try {
      const result = await api.post("/api/content/generate", {
        topic: topic.trim(),
        type,
        keywords: keywords.trim(),
        instructions: instructions.trim(),
      });

      setGenerateContent(result.data.content);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setError(error.response?.data?.message || "Content generate Error");
      setLoading(false);
    }
  };

  const copyContent = async () => {
    if (!generateContent) {
      return;
    }

    await navigator.clipboard.writeText(generateContent);
    setCopied(true);

    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar setUser={onLogout} />

      <main className="mx-auto max-w-3xl space-y-6 p-4 py-8 sm:p-6">
        <div className="flex flex-wrap gap-2">
          {tools.map(({ title, id, icon: Icon }) => (
            <Button
              key={id}
              type="button"
              variant={type === id ? "default" : "outline"}
              className="gap-2"
              onClick={() => setType(id)}
            >
              <Icon size={16} />
              {title}
            </Button>
          ))}
        </div>

        <Card>
          <CardContent className="space-y-5 p-5 sm:p-6">
            <form onSubmit={handleGenerate} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="topic" className="text-sm font-medium">
                  Topic
                </Label>
                <Input
                  id="topic"
                  required
                  placeholder="Enter your content topic ....."
                  onChange={(e) => setTopic(e.target.value)}
                  value={topic}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="keywords" className="text-sm font-medium">
                  Keywords (optional)
                </Label>
                <Input
                  id="keywords"
                  placeholder="React, JavaScript, Web Development ...."
                  onChange={(e) => setKeywords(e.target.value)}
                  value={keywords}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="instructions" className="text-sm font-medium">
                  Instructions (optional)
                </Label>
                <Textarea
                  id="instructions"
                  row={3}
                  placeholder="Tone, audience, length, or other requirements"
                  onChange={(e) => setInstructions(e.target.value)}
                  value={instructions}
                />
              </div>

              {error && <p className="text-sm text-destructive">{error}</p>}

              <Button
                className="w-full gap-2"
                type="submit"
                disable={loading || !topic.trim()}
              >
                <Sparkles size={16} />
                {loading ? "Generating...." : "Generate Content"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {generateContent && (
          <Card>
            <CardContent className="space-y-4 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <h1 className="font-semibold">Generated Content</h1>
                <Button
                  size="sm"
                  variant="outline"
                  className="gap-2"
                  onClick={copyContent}
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? "copied" : "copy"}
                </Button>
              </div>

              <div className="whitespace-pre-wrap break-words  text-sm leading-7">
                {generateContent}
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}

export default GenerateContent;
