import { Outlet, Link, useLocation } from "react-router";
import { Home, BookOpen, Gamepad2, Shield, Calendar, MapPin, Settings } from "lucide-react";

export function Layout() {
  const location = useLocation();

  const navItems = [
    { path: "/", icon: Home, label: "홈" },
    { path: "/education", icon: BookOpen, label: "금융교육" },
    { path: "/simulation", icon: Gamepad2, label: "실습" },
    { path: "/security", icon: Shield, label: "보안" },
    { path: "/programs", icon: Calendar, label: "프로그램" },
    { path: "/institutions", icon: MapPin, label: "기관안내" },
    { path: "/settings", icon: Settings, label: "설정" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-blue-600 text-white py-4 px-6 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <span className="text-blue-600 font-bold text-xl">F</span>
            </div>
            <h1 className="text-2xl font-bold">FinBridge</h1>
          </div>
          <p className="text-sm text-blue-100">디지털 금융 배움터</p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors whitespace-nowrap ${
                    isActive
                      ? "border-blue-600 text-blue-600 bg-blue-50"
                      : "border-transparent text-gray-600 hover:text-blue-600 hover:bg-gray-50"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm text-gray-400">
            © 2026 FinBridge. 디지털 금융 접근성 향상을 위한 교육·지원 플랫폼
          </p>
        </div>
      </footer>
    </div>
  );
}
