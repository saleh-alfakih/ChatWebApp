import { Route, Routes } from "react-router-dom";
import "./globals.css";
import { Home } from "./_root/pages";
import SigninForm from "./_auth/forms/signinform";
import SignupForm from "./_auth/forms/signupform";
import AuthLayout from "./_auth/AuthLayout";
import { Toaster } from "@/components/ui/sonner";

const App = () => {
  return (
    <main className="flex h-screen">
      <Routes>
        {/* public routes */}
        <Route element={<AuthLayout />}>
          <Route path="/sign-in" element={<SigninForm />} />
          <Route path="/sign-up" element={<SignupForm />} />
        </Route>

        {/* private routes */}
        <Route index element={<Home />} />
      </Routes>
      <Toaster />
    </main>
  );
};

export default App;
