import { LogOut, Sparkles } from "lucide-react";
import React from "react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import api from "../../api";

function Navbar({ setUser }) {
  const naviagte = useNavigate();

  const handleLogout = async () => {
    try {
      await api.get("/api/auth/logout");
      setUser(null);
      naviagte("/", { replace: true });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
        <div
          className="flex shrink-0 items-center gap-2"
          onClick={() => naviagte("/dashboard")}
        >
          <div className="flex size-9 items-center justify-center rounded-lg text-white bg-gray-800">
            <Sparkles className="size-5" />
          </div>
          <span className="text-base font-bold tracking-tight sm:text-lg">
            ContentAI
          </span>
        </div>

        <Button
          size="lg"
          onClick={handleLogout}
          className="flex items-center gap-1.5 px-2 sm:gap-2 sm:px-3 bg-gray-800"
        >
          <LogOut className="size-4 shrink-0" />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </nav>
    </header>
  );
}

export default Navbar;
