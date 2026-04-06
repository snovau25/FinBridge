import { useState } from "react";
import { CreditCard, ArrowLeft, ArrowRight } from "lucide-react";

export function Simulation() {
  const [step, setStep] = useState(0);
  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");
  const [completed, setCompleted] = useState(false);

  const steps = [
    {
      title: "카드를 넣어주세요",
      description: "카드의 화살표 방향을 확인하고 삽입구에 넣어주세요",
      action: "card-insert",
    },
    {
      title: "비밀번호를 입력하세요",
      description: "4자리 비밀번호를 입력해주세요",
      action: "pin-input",
    },
    {
      title: "서비스를 선택하세요",
      description: "원하시는 서비스를 선택해주세요",
      action: "service-select",
    },
    {
      title: "금액을 입력하세요",
      description: "출금하실 금액을 입력해주세요",
      action: "amount-input",
    },
    {
      title: "확인해주세요",
      description: "입력하신 정보를 확인하고 완료 버튼을 눌러주세요",
      action: "confirm",
    },
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      setCompleted(true);
    }
  };

  const handlePrev = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const handleReset = () => {
    setStep(0);
    setAmount("");
    setPin("");
    setCompleted(false);
  };

  if (completed) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold mb-4">실습을 완료했습니다!</h2>
          <p className="text-xl text-gray-600 mb-8">
            ATM 사용 방법을 성공적으로 연습하셨습니다.<br />
            이제 실제 ATM에서도 자신감 있게 사용하실 수 있습니다.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={handleReset}
              className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold"
            >
              다시 연습하기
            </button>
            <button
              onClick={() => window.history.back()}
              className="bg-gray-200 text-gray-700 px-8 py-4 rounded-lg hover:bg-gray-300 transition-colors text-lg font-semibold"
            >
              뒤로 가기
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentStep = steps[step];

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">ATM 실습</h2>
        <p className="text-lg text-gray-600">실제 ATM과 같은 환경에서 안전하게 연습해보세요</p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-600">진행도</span>
          <span className="text-sm font-medium text-blue-600">
            {step + 1} / {steps.length}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-blue-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Instructions */}
        <div className="bg-blue-50 rounded-2xl p-8 border-2 border-blue-200">
          <div className="mb-6">
            <div className="text-sm font-semibold text-blue-600 mb-2">단계 {step + 1}</div>
            <h3 className="text-2xl font-bold mb-3">{currentStep.title}</h3>
            <p className="text-lg text-gray-700">{currentStep.description}</p>
          </div>

          {currentStep.action === "pin-input" && (
            <div className="bg-white rounded-lg p-6 mb-6">
              <label className="block text-sm font-medium mb-2">비밀번호 (연습용)</label>
              <input
                type="password"
                maxLength={4}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                placeholder="1234"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-2xl text-center tracking-widest"
              />
              <p className="text-sm text-gray-500 mt-2">💡 연습이니까 아무 숫자나 입력해보세요</p>
            </div>
          )}

          {currentStep.action === "amount-input" && (
            <div className="bg-white rounded-lg p-6 mb-6">
              <label className="block text-sm font-medium mb-2">출금 금액</label>
              <input
                type="text"
                value={amount}
                onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))}
                placeholder="50000"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-2xl"
              />
              <div className="grid grid-cols-3 gap-2 mt-4">
                {["10000", "30000", "50000", "100000", "300000", "500000"].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setAmount(preset)}
                    className="bg-gray-100 hover:bg-gray-200 py-2 rounded font-medium transition-colors"
                  >
                    {parseInt(preset).toLocaleString()}원
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={handlePrev}
              disabled={step === 0}
              className="flex-1 flex items-center justify-center gap-2 bg-gray-200 text-gray-700 px-6 py-4 rounded-lg hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-lg font-semibold"
            >
              <ArrowLeft className="w-5 h-5" />
              이전
            </button>
            <button
              onClick={handleNext}
              className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-4 rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold"
            >
              다음
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ATM Screen Simulation */}
        <div className="bg-gray-800 rounded-2xl p-8 shadow-2xl">
          <div className="bg-gray-900 rounded-xl overflow-hidden border-4 border-gray-700">
            {/* ATM Screen */}
            <div className="bg-gradient-to-b from-blue-900 to-blue-950 p-8 min-h-[500px] flex flex-col">
              <div className="flex-1 flex flex-col items-center justify-center text-white">
                {currentStep.action === "card-insert" && (
                  <div className="text-center">
                    <CreditCard className="w-24 h-24 mx-auto mb-6 animate-pulse" />
                    <div className="text-2xl font-bold mb-2">카드를 넣어주세요</div>
                    <div className="text-blue-300">↓ 화살표 방향 확인</div>
                  </div>
                )}

                {currentStep.action === "pin-input" && (
                  <div className="text-center w-full">
                    <div className="text-2xl font-bold mb-6">비밀번호 입력</div>
                    <div className="flex justify-center gap-3 mb-8">
                      {[0, 1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className={`w-4 h-4 rounded-full ${
                            pin.length > i ? "bg-white" : "bg-blue-800"
                          }`}
                        />
                      ))}
                    </div>
                    <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, ""].map((num, i) => (
                        <button
                          key={i}
                          className={`py-4 rounded-lg font-bold text-xl ${
                            num === "" ? "invisible" : "bg-blue-800 hover:bg-blue-700"
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {currentStep.action === "service-select" && (
                  <div className="w-full space-y-3">
                    <div className="text-2xl font-bold mb-6 text-center">서비스 선택</div>
                    {["출금", "입금", "이체", "잔액조회"].map((service) => (
                      <button
                        key={service}
                        className="w-full bg-blue-800 hover:bg-blue-700 py-4 rounded-lg font-bold text-xl transition-colors"
                      >
                        {service}
                      </button>
                    ))}
                  </div>
                )}

                {currentStep.action === "amount-input" && (
                  <div className="text-center w-full">
                    <div className="text-2xl font-bold mb-6">출금 금액 입력</div>
                    <div className="bg-blue-950 rounded-lg p-6 mb-6">
                      <div className="text-4xl font-bold">{amount ? `${parseInt(amount).toLocaleString()}원` : "0원"}</div>
                    </div>
                    <div className="text-sm text-blue-300">원하시는 금액을 입력하세요</div>
                  </div>
                )}

                {currentStep.action === "confirm" && (
                  <div className="text-center w-full">
                    <div className="text-2xl font-bold mb-6">확인</div>
                    <div className="bg-blue-950 rounded-lg p-6 mb-6 text-left space-y-3">
                      <div className="flex justify-between">
                        <span className="text-blue-300">서비스</span>
                        <span className="font-bold">출금</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-300">금액</span>
                        <span className="font-bold">{amount ? `${parseInt(amount).toLocaleString()}원` : "0원"}</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <button className="w-full bg-green-600 hover:bg-green-700 py-4 rounded-lg font-bold text-xl transition-colors">
                        확인
                      </button>
                      <button className="w-full bg-red-600 hover:bg-red-700 py-4 rounded-lg font-bold text-xl transition-colors">
                        취소
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="mt-6 text-center text-gray-400 text-sm">
            💡 이것은 연습용 화면입니다. 실제 ATM과 화면이 다를 수 있습니다.
          </div>
        </div>
      </div>
    </div>
  );
}
