import { Outlet } from "react-router";
import AuthIntro from '../components/AuthIntro/AuthIntro';

export default function AuthLayout() {
  return (
    <>
      <main className="min-h-screen flex items-center content-center">
        <div className="grid grid-cols-1 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <AuthIntro />
          </div>
          <div className="lg:col-span-2">
            <Outlet />
          </div>
        </div>
      </main>
    </>
  );
}
