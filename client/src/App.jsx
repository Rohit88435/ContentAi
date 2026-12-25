import React, { useState } from "react";
import { Button } from "./components/ui/button";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from "./Pages/Dashboard";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./components/ui/card";
import { Sparkles } from "lucide-react";

function AuthScreen() {
  const navigete = useNavigate();
  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-muted/30">
      <Card className="w-full max-w-md">
        <CardHeader className="flex flex-col items-center text-center">
          <div className="mb-2 flex size-12 items-center justify-center rounded-xl text-white bg-gray-800">
            <Sparkles className="size-6 " />
          </div>
          <CardTitle className="text-2xl">Welcome to ContentAI</CardTitle>
          <CardDescription className="">
            Sign in or create an account to start generating content
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-3">
          <Button
            onClick={() => {
              navigete("/login");
            }}
            className="w-full bg-gray-800"
          >
            Login
          </Button>
          <Button
            onClick={() => {
              navigete("/register");
            }}
            className="w-full "
            variant="outline"
          >
            Register
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function App() {
  const [user, setUser] = useState("");
  return (
    <Routes>
      <Route
        path="/"
        element={user ? <Navigate to="/dashboard" replace /> : <AuthScreen />}
      />
      <Route
        path="/login"
        element={
          user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Login onLogin={setUser} />
          )
        }
      />
      <Route
        path="/register"
        element={
          user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Register onLogin={setUser} />
          )
        }
      />
      <Route
        path="/dashboard"
        element={user ? <Dashboard user={user} /> : <Navigate to="/" replace />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
