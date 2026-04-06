import { useState } from "react";
import { Calendar as CalendarIcon, MapPin, Users, Clock, ChevronLeft, ChevronRight, Filter } from "lucide-react";

export function Programs() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date(2026, 3, 6)); // April 6, 2026
  const [selectedType, setSelectedType] = useState<string>("all");

  // Mock program data
  const programs = [
    {
      id: 1,
      date: "2026-04-10",
      title: "기초 금융 교육",
      type: "교육",
      time: "14:00 - 16:00",
      location: "서울 강남구 금융교육센터",
      mode: "오프라인",
      capacity: 30,
      registered: 12,
      description: "ATM 및 모바일 뱅킹 기초 교육",
    },
    {
      id: 2,
      date: "2026-04-12",
      title: "보이스피싱 예방 특강",
      type: "교육",
      time: "10:00 - 12:00",
      location: "온라인 (Zoom)",
      mode: "온라인",
      capacity: 100,
      registered: 45,
      description: "최신 금융 사기 수법과 예방 방법",
    },
    {
      id: 3,
      date: "2026-04-15",
      title: "모바일 뱅킹 실습",
      type: "체험",
      time: "13:00 - 15:00",
      location: "서울 서초구 복지관",
      mode: "오프라인",
      capacity: 20,
      registered: 18,
      description: "스마트폰으로 직접 실습하는 시간",
    },
    {
      id: 4,
      date: "2026-04-18",
      title: "금융 상담",
      type: "상담",
      time: "09:00 - 18:00",
      location: "서울 종로구 금융복지상담센터",
      mode: "오프라인",
      capacity: 10,
      registered: 8,
      description: "1:1 맞춤 금융 상담 (사전 예약 필수)",
    },
    {
      id: 5,
      date: "2026-04-20",
      title: "간편결제 체험",
      type: "체험",
      time: "14:00 - 16:00",
      location: "온라인 (YouTube Live)",
      mode: "온라인",
      capacity: 200,
      registered: 67,
      description: "QR코드 결제, 삼성페이, 카카오페이 사용법",
    },
  ];

  const types = [
    { id: "all", label: "전체", color: "bg-gray-500" },
    { id: "교육", label: "교육", color: "bg-blue-500" },
    { id: "상담", label: "상담", color: "bg-green-500" },
    { id: "체험", label: "체험", color: "bg-purple-500" },
  ];

  const filteredPrograms =
    selectedType === "all"
      ? programs
      : programs.filter((p) => p.type === selectedType);

  const currentMonth = selectedDate.getMonth();
  const currentYear = selectedDate.getFullYear();

  const goToPreviousMonth = () => {
    setSelectedDate(new Date(currentYear, currentMonth - 1, 1));
  };

  const goToNextMonth = () => {
    setSelectedDate(new Date(currentYear, currentMonth + 1, 1));
  };

  const monthNames = [
    "1월", "2월", "3월", "4월", "5월", "6월",
    "7월", "8월", "9월", "10월", "11월", "12월"
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">금융 교육·상담 프로그램</h2>
        <p className="text-lg text-gray-600">지역별 금융 교육 일정을 확인하고 신청하세요</p>
      </div>

      {/* Filter */}
      <div className="mb-8 bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center gap-3 mb-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <h3 className="font-bold text-lg">프로그램 유형</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {types.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                selectedType === type.id
                  ? `${type.color} text-white shadow-lg scale-105`
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Calendar Header */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <CalendarIcon className="w-6 h-6 text-blue-600" />
            <h3 className="text-2xl font-bold">
              {currentYear}년 {monthNames[currentMonth]}
            </h3>
          </div>
          <div className="flex gap-2">
            <button
              onClick={goToPreviousMonth}
              className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={goToNextMonth}
              className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-blue-800">
            💡 <strong>{filteredPrograms.length}개</strong>의 프로그램이 예정되어 있습니다
          </p>
        </div>
      </div>

      {/* Programs List */}
      <div className="space-y-6">
        {filteredPrograms.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <div className="text-gray-400 mb-4">
              <CalendarIcon className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-bold text-gray-600 mb-2">프로그램이 없습니다</h3>
            <p className="text-gray-500">다른 유형을 선택하거나 다음 달을 확인해보세요</p>
          </div>
        ) : (
          filteredPrograms.map((program) => {
            const typeInfo = types.find((t) => t.id === program.type) || types[0];
            const progressPercent = (program.registered / program.capacity) * 100;
            const isFull = program.registered >= program.capacity;

            return (
              <div
                key={program.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-gray-100 hover:border-blue-200 transition-colors"
              >
                <div className="flex">
                  {/* Date Badge */}
                  <div className="bg-blue-600 text-white p-6 flex flex-col items-center justify-center min-w-[120px]">
                    <div className="text-4xl font-bold">{new Date(program.date).getDate()}</div>
                    <div className="text-sm">
                      {monthNames[new Date(program.date).getMonth()]}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`${typeInfo.color} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                            {program.type}
                          </span>
                          {isFull && (
                            <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold">
                              마감
                            </span>
                          )}
                        </div>
                        <h4 className="text-2xl font-bold mb-2">{program.title}</h4>
                        <p className="text-gray-600 mb-4">{program.description}</p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="w-5 h-5" />
                        <span>{program.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-5 h-5" />
                        <span>{program.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Users className="w-5 h-5" />
                        <span>
                          {program.registered} / {program.capacity}명
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            isFull ? "bg-red-500" : "bg-blue-600"
                          }`}
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                    </div>

                    <button
                      disabled={isFull}
                      className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                        isFull
                          ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                          : "bg-blue-600 text-white hover:bg-blue-700"
                      }`}
                    >
                      {isFull ? "신청 마감" : "신청하기"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Info Section */}
      <div className="mt-12 bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl p-8 text-white">
        <h3 className="text-2xl font-bold mb-4">프로그램 신청 안내</h3>
        <ul className="space-y-2 text-lg text-purple-100">
          <li>• 모든 프로그램은 무료로 제공됩니다</li>
          <li>• 온라인 프로그램은 링크가 이메일로 발송됩니다</li>
          <li>• 오프라인 프로그램은 사전 예약이 필수입니다</li>
          <li>• 취소는 프로그램 시작 24시간 전까지 가능합니다</li>
        </ul>
      </div>
    </div>
  );
}
