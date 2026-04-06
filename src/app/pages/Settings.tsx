import { useState } from "react";
import { useAccessibility } from "../contexts/AccessibilityContext";
import { Type, Eye, Volume2, Moon, Check } from "lucide-react";

export function Settings() {
  const { fontSize, highContrast, voiceEnabled, setFontSize, setHighContrast, setVoiceEnabled } =
    useAccessibility();

  const fontSizes = [
    { id: "normal", label: "보통", size: "text-base" },
    { id: "large", label: "크게", size: "text-lg" },
    { id: "xlarge", label: "아주 크게", size: "text-xl" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">접근성 설정</h2>
        <p className="text-lg text-gray-600">더 편리하게 사용할 수 있도록 설정을 조정하세요</p>
      </div>

      {/* Font Size Setting */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <Type className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-2">글자 크기</h3>
            <p className="text-gray-600 mb-6">화면의 글자 크기를 조정할 수 있습니다</p>

            <div className="space-y-3">
              {fontSizes.map((size) => (
                <button
                  key={size.id}
                  onClick={() => setFontSize(size.id as "normal" | "large" | "xlarge")}
                  className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all ${
                    fontSize === size.id
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 hover:border-blue-300 bg-white"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        fontSize === size.id
                          ? "border-blue-600 bg-blue-600"
                          : "border-gray-300"
                      }`}
                    >
                      {fontSize === size.id && <Check className="w-4 h-4 text-white" />}
                    </div>
                    <span className={`font-semibold ${size.size}`}>{size.label}</span>
                  </div>
                  <span className={`text-gray-500 ${size.size}`}>
                    이것은 샘플 텍스트입니다
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* High Contrast Setting */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <Eye className="w-6 h-6 text-purple-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-2xl font-bold">고대비 모드</h3>
              <button
                onClick={() => setHighContrast(!highContrast)}
                className={`relative w-16 h-8 rounded-full transition-colors ${
                  highContrast ? "bg-blue-600" : "bg-gray-300"
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                    highContrast ? "translate-x-8" : ""
                  }`}
                />
              </button>
            </div>
            <p className="text-gray-600">
              색상 대비를 높여서 텍스트와 이미지를 더 명확하게 볼 수 있습니다
            </p>
          </div>
        </div>
      </div>

      {/* Voice Guide Setting */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <Volume2 className="w-6 h-6 text-green-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-2xl font-bold">음성 안내</h3>
              <button
                onClick={() => setVoiceEnabled(!voiceEnabled)}
                className={`relative w-16 h-8 rounded-full transition-colors ${
                  voiceEnabled ? "bg-blue-600" : "bg-gray-300"
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                    voiceEnabled ? "translate-x-8" : ""
                  }`}
                />
              </button>
            </div>
            <p className="text-gray-600">
              화면의 내용을 음성으로 읽어줍니다 (일부 기능에서만 지원)
            </p>
          </div>
        </div>
      </div>

      {/* Dark Mode (Coming Soon) */}
      <div className="bg-gray-100 rounded-xl shadow-lg p-8 mb-6 opacity-60">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gray-300 rounded-lg flex items-center justify-center flex-shrink-0">
            <Moon className="w-6 h-6 text-gray-500" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-2xl font-bold text-gray-500">다크 모드</h3>
              <span className="bg-gray-300 text-gray-600 px-3 py-1 rounded-full text-sm font-semibold">
                준비중
              </span>
            </div>
            <p className="text-gray-500">어두운 테마를 적용합니다 (곧 제공 예정)</p>
          </div>
        </div>
      </div>

      {/* Preview Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
        <h3 className="text-2xl font-bold mb-4">설정 미리보기</h3>
        <div className="bg-white/10 backdrop-blur rounded-lg p-6">
          <p className="mb-3">
            현재 설정:
          </p>
          <ul className="space-y-2 text-blue-100">
            <li>• 글자 크기: <strong>{fontSizes.find((s) => s.id === fontSize)?.label}</strong></li>
            <li>• 고대비 모드: <strong>{highContrast ? "켜짐" : "꺼짐"}</strong></li>
            <li>• 음성 안내: <strong>{voiceEnabled ? "켜짐" : "꺼짐"}</strong></li>
          </ul>
        </div>
        <p className="mt-6 text-blue-100 text-sm">
          설정은 자동으로 저장되며, 다음 방문 시에도 유지됩니다
        </p>
      </div>

      {/* Additional Info */}
      <div className="mt-8 bg-gray-50 border-2 border-gray-200 rounded-xl p-6">
        <h4 className="font-bold mb-3">💡 도움말</h4>
        <ul className="space-y-2 text-gray-700">
          <li>• 글자가 너무 작아서 보기 어려우시다면 <strong>'아주 크게'</strong>를 선택하세요</li>
          <li>• 화면이 흐릿하게 보이신다면 <strong>'고대비 모드'</strong>를 켜보세요</li>
          <li>• 글자 읽기가 어려우시다면 <strong>'음성 안내'</strong>를 활용하세요</li>
        </ul>
      </div>
    </div>
  );
}
