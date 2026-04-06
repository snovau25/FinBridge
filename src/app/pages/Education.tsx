import { useState } from "react";
import { CreditCard, Smartphone, Banknote, QrCode, ArrowRight, CheckCircle2, Play, Volume2 } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Education() {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

  const courses = [
    {
      id: "atm",
      icon: Banknote,
      title: "ATM 사용법",
      description: "현금 입출금부터 계좌이체까지",
      duration: "10분",
      level: "기초",
      color: "bg-blue-500",
      image: "https://images.unsplash.com/photo-1746826618149-7c54e99e7946?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdG0lMjBtYWNoaW5lJTIwYmFua2luZ3xlbnwxfHx8fDE3NzU0NzA3NjV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      steps: [
        "1단계: 카드 삽입하기",
        "2단계: 비밀번호 입력하기",
        "3단계: 원하는 서비스 선택하기",
        "4단계: 금액 입력하기",
        "5단계: 확인 및 영수증 받기",
      ],
    },
    {
      id: "transfer",
      icon: CreditCard,
      title: "계좌 이체",
      description: "은행 앱으로 송금하는 방법",
      duration: "15분",
      level: "기초",
      color: "bg-green-500",
      image: "https://images.unsplash.com/photo-1758691736591-5bf31a5d0dea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBlZHVjYXRpb24lMjBjbGFzc3Jvb218ZW58MXx8fHwxNzc1NDY3NTE4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      steps: [
        "1단계: 은행 앱 실행하기",
        "2단계: 이체 메뉴 찾기",
        "3단계: 받는 사람 계좌번호 입력",
        "4단계: 금액과 입금자명 입력",
        "5단계: 비밀번호로 최종 확인",
      ],
    },
    {
      id: "mobile",
      icon: Smartphone,
      title: "모바일 뱅킹 기초",
      description: "스마트폰으로 은행 업무 보기",
      duration: "20분",
      level: "기초",
      color: "bg-purple-500",
      image: "https://images.unsplash.com/photo-1758384076201-a043c8535830?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwa29yZWFuJTIwcGVyc29uJTIwbW9iaWxlJTIwYmFua2luZ3xlbnwxfHx8fDE3NzU0NzA3NjR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      steps: [
        "1단계: 앱 다운로드 및 설치",
        "2단계: 본인 인증하기",
        "3단계: 계좌 연결하기",
        "4단계: 주요 기능 살펴보기",
        "5단계: 보안 설정하기",
      ],
    },
    {
      id: "payment",
      icon: QrCode,
      title: "간편결제 사용법",
      description: "QR코드로 쉽게 결제하기",
      duration: "12분",
      level: "중급",
      color: "bg-orange-500",
      image: "https://images.unsplash.com/photo-1758691736591-5bf31a5d0dea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBlZHVjYXRpb24lMjBjbGFzc3Jvb218ZW58MXx8fHwxNzc1NDY3NTE4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      steps: [
        "1단계: 간편결제 앱 설정",
        "2단계: 결제 수단 등록",
        "3단계: QR코드 스캔하기",
        "4단계: 결제 금액 확인",
        "5단계: 비밀번호로 결제 완료",
      ],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">금융 교육 콘텐츠</h2>
        <p className="text-lg text-gray-600">단계별로 천천히 배워보세요. 모든 강의는 무료입니다.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {courses.map((course) => {
          const Icon = course.icon;
          const isSelected = selectedCourse === course.id;

          return (
            <div key={course.id} className="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-gray-100">
              <div className="relative h-48">
                <ImageWithFallback
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute top-4 left-4 ${course.color} text-white px-4 py-2 rounded-lg flex items-center gap-2`}>
                  <Icon className="w-5 h-5" />
                  <span className="font-semibold">{course.level}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{course.title}</h3>
                <p className="text-gray-600 mb-4">{course.description}</p>

                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1">
                    <Play className="w-4 h-4" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Volume2 className="w-4 h-4" />
                    음성 안내 제공
                  </span>
                </div>

                <button
                  onClick={() => setSelectedCourse(isSelected ? null : course.id)}
                  className={`w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
                    isSelected
                      ? "bg-gray-200 text-gray-700"
                      : `${course.color} text-white hover:opacity-90`
                  }`}
                >
                  {isSelected ? "접기" : "학습 시작하기"}
                  <ArrowRight className="w-5 h-5" />
                </button>

                {isSelected && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h4 className="font-bold mb-4 text-lg">학습 단계</h4>
                    <div className="space-y-3">
                      {course.steps.map((step, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{step}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-sm text-blue-800">
                        💡 <strong>팁:</strong> 각 단계를 천천히 따라하세요. 궁금한 점이 있으면 언제든지 되돌아가서 다시 볼 수 있습니다.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 추가 정보 섹션 */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
        <h3 className="text-2xl font-bold mb-4">더 많은 학습이 필요하신가요?</h3>
        <p className="text-lg mb-6 text-blue-100">
          실제 화면과 같은 환경에서 직접 연습해볼 수 있는 실습 메뉴를 이용해보세요.
        </p>
        <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
          실습하러 가기 →
        </button>
      </div>
    </div>
  );
}
