import { Shield, AlertTriangle, Phone, Mail, MessageSquare, CheckCircle2, XCircle } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Security() {
  const scamTypes = [
    {
      icon: Phone,
      title: "보이스피싱",
      description: "전화로 금융기관이나 정부기관을 사칭하여 금전을 요구하는 수법",
      color: "bg-red-500",
      examples: [
        "금융감독원입니다. 계좌가 해킹되었으니 안전계좌로 이체하세요",
        "검찰청입니다. 당신 명의의 계좌가 범죄에 사용되었습니다",
        "경찰청입니다. 보안을 위해 비밀번호를 알려주세요",
      ],
      prevention: [
        "금융기관은 절대 전화로 비밀번호나 계좌번호를 요구하지 않습니다",
        "의심스러운 전화는 바로 끊고 해당 기관에 직접 연락하세요",
        "안전계좌는 존재하지 않습니다",
      ],
    },
    {
      icon: MessageSquare,
      title: "스미싱",
      description: "문자메시지로 링크를 보내 개인정보를 탈취하거나 악성코드를 설치하는 수법",
      color: "bg-orange-500",
      examples: [
        "[Web발신] 택배가 도착했습니다. 확인: http://xxx.xxx",
        "카드 승인 999만원. 본인 아니면 클릭: http://xxx.xxx",
        "당첨되었습니다! 상품 수령: http://xxx.xxx",
      ],
      prevention: [
        "출처가 불분명한 문자의 링크는 절대 클릭하지 마세요",
        "금융기관 문자라도 링크를 클릭하지 말고 앱을 직접 실행하세요",
        "의심스러운 문자는 즉시 삭제하세요",
      ],
    },
    {
      icon: Mail,
      title: "파밍/피싱",
      description: "가짜 웹사이트로 유도하여 금융정보를 입력하게 하는 수법",
      color: "bg-purple-500",
      examples: [
        "진짜와 거의 똑같은 은행 웹사이트",
        "이메일로 받은 '긴급 보안 업데이트' 링크",
        "정부 지원금 신청 사이트를 가장한 페이지",
      ],
      prevention: [
        "웹사이트 주소를 반드시 확인하세요 (https, 도메인)",
        "즐겨찾기에 등록한 사이트만 이용하세요",
        "이메일이나 문자의 링크가 아닌 직접 입력하여 접속하세요",
      ],
    },
  ];

  const safetyTips = [
    { icon: CheckCircle2, text: "금융기관은 전화나 문자로 비밀번호를 절대 묻지 않습니다", type: "do" },
    { icon: CheckCircle2, text: "의심스러운 전화는 끊고 공식 번호로 직접 확인하세요", type: "do" },
    { icon: CheckCircle2, text: "금융 앱에는 반드시 공식 인증서를 사용하세요", type: "do" },
    { icon: CheckCircle2, text: "정기적으로 계좌 거래내역을 확인하세요", type: "do" },
    { icon: XCircle, text: "출처 불명의 링크는 절대 클릭하지 마세요", type: "dont" },
    { icon: XCircle, text: "타인에게 비밀번호나 OTP 번호를 알려주지 마세요", type: "dont" },
    { icon: XCircle, text: "공용 컴퓨터에서 금융 서비스를 이용하지 마세요", type: "dont" },
    { icon: XCircle, text: "의심스러운 앱은 설치하지 마세요", type: "dont" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">금융 사기 예방 & 보안 교육</h2>
        <p className="text-lg text-gray-600">최신 금융 사기 수법을 알아보고 안전하게 대응하세요</p>
      </div>

      {/* Alert Banner */}
      <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 mb-12 flex items-start gap-4">
        <AlertTriangle className="w-8 h-8 text-red-600 flex-shrink-0" />
        <div>
          <h3 className="text-xl font-bold text-red-900 mb-2">⚠️ 중요한 안내</h3>
          <p className="text-red-800 text-lg">
            금융기관, 경찰, 검찰 등 어떤 기관도 전화로 비밀번호, OTP, 계좌번호를 요구하지 않습니다.
            <br />
            의심스러운 경우 즉시 전화를 끊고 112 또는 금융감독원(1332)에 신고하세요.
          </p>
        </div>
      </div>

      {/* Hero Image */}
      <div className="mb-12">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1751448555253-f39c06e29d82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwcHJvdGVjdGlvbiUyMHNoaWVsZHxlbnwxfHx8fDE3NzU0NzA3NjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="보안"
          className="w-full h-64 object-cover rounded-2xl shadow-lg"
        />
      </div>

      {/* Scam Types */}
      <div className="mb-12">
        <h3 className="text-2xl font-bold mb-6">주요 금융 사기 유형</h3>
        <div className="space-y-6">
          {scamTypes.map((scam, index) => {
            const Icon = scam.icon;
            return (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-gray-100">
                <div className={`${scam.color} text-white p-6`}>
                  <div className="flex items-center gap-3 mb-2">
                    <Icon className="w-8 h-8" />
                    <h4 className="text-2xl font-bold">{scam.title}</h4>
                  </div>
                  <p className="text-lg">{scam.description}</p>
                </div>
                <div className="p-6">
                  <div className="mb-6">
                    <h5 className="font-bold text-lg mb-3 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-orange-500" />
                      실제 사례
                    </h5>
                    <div className="space-y-2">
                      {scam.examples.map((example, i) => (
                        <div key={i} className="bg-red-50 border border-red-200 rounded-lg p-3 text-gray-800">
                          "{example}"
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h5 className="font-bold text-lg mb-3 flex items-center gap-2">
                      <Shield className="w-5 h-5 text-green-500" />
                      예방 방법
                    </h5>
                    <div className="space-y-2">
                      {scam.prevention.map((tip, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{tip}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Safety Tips */}
      <div className="mb-12">
        <h3 className="text-2xl font-bold mb-6">안전한 금융 생활 수칙</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {safetyTips.map((tip, index) => {
            const Icon = tip.icon;
            const isDo = tip.type === "do";
            return (
              <div
                key={index}
                className={`rounded-xl p-4 border-2 ${
                  isDo
                    ? "bg-green-50 border-green-200"
                    : "bg-red-50 border-red-200"
                }`}
              >
                <div className="flex items-start gap-3">
                  <Icon
                    className={`w-6 h-6 flex-shrink-0 ${
                      isDo ? "text-green-600" : "text-red-600"
                    }`}
                  />
                  <span className={`text-lg ${isDo ? "text-green-900" : "text-red-900"}`}>
                    {tip.text}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Emergency Contacts */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
        <h3 className="text-2xl font-bold mb-6">긴급 연락처</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/10 rounded-xl p-6 backdrop-blur">
            <Phone className="w-8 h-8 mb-3" />
            <div className="text-sm text-blue-100 mb-1">경찰청</div>
            <div className="text-3xl font-bold">112</div>
          </div>
          <div className="bg-white/10 rounded-xl p-6 backdrop-blur">
            <Phone className="w-8 h-8 mb-3" />
            <div className="text-sm text-blue-100 mb-1">금융감독원</div>
            <div className="text-3xl font-bold">1332</div>
          </div>
          <div className="bg-white/10 rounded-xl p-6 backdrop-blur">
            <Phone className="w-8 h-8 mb-3" />
            <div className="text-sm text-blue-100 mb-1">금융소비자보호</div>
            <div className="text-3xl font-bold">1332</div>
          </div>
        </div>
        <p className="mt-6 text-blue-100">
          의심스러운 상황이 발생하면 즉시 위 번호로 연락하세요. 24시간 상담 가능합니다.
        </p>
      </div>
    </div>
  );
}
