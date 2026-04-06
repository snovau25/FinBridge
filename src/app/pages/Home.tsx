import { Link } from "react-router";
import { BookOpen, Gamepad2, Shield, Calendar, MapPin, ArrowRight, Users, Target, TrendingUp } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Home() {
  const features = [
    {
      icon: BookOpen,
      title: "금융 교육",
      description: "ATM, 계좌이체, 모바일뱅킹을 쉽게 배워보세요",
      path: "/education",
      color: "bg-blue-500",
    },
    {
      icon: Gamepad2,
      title: "실습하기",
      description: "안전한 가상 환경에서 직접 연습해보세요",
      path: "/simulation",
      color: "bg-green-500",
    },
    {
      icon: Shield,
      title: "보안 교육",
      description: "보이스피싱, 스미싱 등 금융 사기를 예방하세요",
      path: "/security",
      color: "bg-red-500",
    },
    {
      icon: Calendar,
      title: "교육 프로그램",
      description: "지역별 금융 교육 일정을 확인하세요",
      path: "/programs",
      color: "bg-purple-500",
    },
    {
      icon: MapPin,
      title: "기관 안내",
      description: "가까운 금융 교육 센터를 찾아보세요",
      path: "/institutions",
      color: "bg-orange-500",
    },
  ];

  const stats = [
    { icon: Users, label: "누적 학습자", value: "12,345명" },
    { icon: Target, label: "교육 콘텐츠", value: "150개" },
    { icon: TrendingUp, label: "만족도", value: "95%" },
  ];

  return (
    <div className="bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              디지털 금융,
              <br />
              <span className="text-blue-600">쉽고 안전하게</span> 배우세요
            </h2>
            <p className="text-xl text-gray-600 mb-6">
              FinBridge는 디지털 금융이 어려운 분들을 위한
              <br />
              맞춤형 교육 플랫폼입니다
            </p>
            <Link
              to="/education"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold"
            >
              지금 시작하기
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1758384076201-a043c8535830?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwa29yZWFuJTIwcGVyc29uJTIwbW9iaWxlJTIwYmFua2luZ3xlbnwxfHx8fDE3NzU0NzA3NjR8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="디지털 금융 교육"
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-blue-600 text-white py-12 mb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <Icon className="w-12 h-12 mx-auto mb-3" />
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-blue-100">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h3 className="text-3xl font-bold text-center mb-12">주요 서비스</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Link
                key={index}
                to={feature.path}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow border-2 border-transparent hover:border-blue-200"
              >
                <div className={`${feature.color} w-16 h-16 rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-2xl font-bold mb-3">{feature.title}</h4>
                <p className="text-gray-600 text-lg mb-4">{feature.description}</p>
                <div className="flex items-center text-blue-600 font-semibold">
                  자세히 보기
                  <ArrowRight className="w-5 h-5 ml-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-12 mb-12">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">지금 바로 시작해보세요</h3>
          <p className="text-xl mb-6 text-blue-100">
            디지털 금융을 이해하고, 연습하고, 안전하게 사용하세요
          </p>
          <Link
            to="/education"
            className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors text-lg font-semibold"
          >
            첫 강의 시작하기
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
