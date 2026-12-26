import Navbar from "@/components/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  Film,
  Play,
} from "lucide-react";
import React, { use, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api";
import { Button } from "@/components/ui/button";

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

function Dashboard({ onLogout }) {
  const [contents, setContent] = useState([]);
  const [totalContents, setTotalContents] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await api.get("/api/content/mycontent", {
          params: { page },
        });

        setContent(result.data.contents);
        setTotalContents(result.data.totalContent);
        setTotalPages(result.data.totalPages);
        setPage(result.data.currentPage);
        setLoading(false);
        setError("");
      } catch (error) {
        console.log(error);
        setError(error.response?.data?.message || "failed to load content");
        setLoading(false);
      }
    };

    fetchContent();
  }, [page]);

  const copyContent = async (item) => {
    await navigator.clipboard.writeText(item.content);
    setCopied(item.id);

    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar setUser={onLogout} />

      <main className="mx-auto max-w-6xl space-y-8 p-4 sm:p-6 lg:p-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map(({ title, icon: Icon, type }) => (
            <Link key={title} to={`/generate?type=${type}`}>
              <Card className="group bg-gray-800 text-white hover:border-foreground/30">
                <CardContent className="flex items-center gap-4 p-5 ">
                  <div className="flex size-11 items-center justify-center rounded-lg bg-muted text-black">
                    <Icon size={21} />
                  </div>
                  <h1 className="flex-1 font-medium">{title}</h1>

                  <ArrowRight size={16} />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold">My Contents</h1>
            <span className="text-sm text-gray-700">
              {totalContents} Contents
            </span>
          </div>
          {loading ? (
            <p className="py-8 text-center text-gray-700">Loading Content...</p>
          ) : error ? (
            <p className="py-8 text-center text-gray-700">{error}</p>
          ) : contents.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center py-12">
                <FileText mb-3 size-8 />
                <span className="font-medium text-gray-700">
                  No Content Generated Yet
                </span>
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="space-y-3">
                {contents.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="flex items-center justify-between p-4 gap-4">
                      <div className="min-w-0">
                        <h2 className="wrap-break-word font-medium">
                          {item.title}
                        </h2>
                        <p className="mt-1 text-xs  text-gray-500">
                          {item.type}. {"  "}
                          {new Date(item.createdAt).toLocaleDateString("en-In")}
                        </p>
                      </div>

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyContent(item)}
                      >
                        {copied === item.id ? (
                          <Check size={16} />
                        ) : (
                          <Copy size={16} />
                        )}
                        <span className="ml-2">
                          {copied === item.id ? "copied" : "copy"}
                        </span>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
              {totalPages > 1 && (
                <div className="flex items-center justify-between border-t pt-4">
                  <p className="text-sm text-gray-500">
                    Page {page} of {totalPages}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      disabled={page <= 1 || loading}
                      onClick={() => setPage((p) => p - 1)}
                    >
                      <ChevronLeft />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      disabled={page >= totalPages || loading}
                      onClick={() => setPage((p) => p + 1)}
                    >
                      <ChevronRight />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
