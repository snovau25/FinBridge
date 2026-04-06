import { useState } from "react";
import { MapPin, Phone, Clock, Navigation, Building2, Search } from "lucide-react";

export function Institutions() {
  const [selectedRegion, setSelectedRegion] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const regions = [
    { id: "all", label: "전체" },
    { id: "서울", label: "서울" },
    { id: "경기", label: "경기" },
    { id: "인천", label: "인천" },
    { id: "부산", label: "부산" },
    { id: "대구", label: "대구" },
  ];

  const institutions = [
    {
      id: 1,
      name: "강남 금융교육센터",
      type: "금융교육센터",
      region: "서울",
      address: "서울특별시 강남구 테헤란로 123",
      phone: "02-1234-5678",
      hours: "평일 09:00 - 18:00",
      services: ["금융교육", "상담", "실습"],
      description: "ATM, 모바일뱅킹 실습 시설 완비",
    },
    {
      id: 2,
      name: "서초구 복지관",
      type: "복지관",
      region: "서울",
      address: "서울특별시 서초구 서초대로 456",
      phone: "02-2345-6789",
      hours: "평일 09:00 - 18:00",
      services: ["금융교육", "상담"],
      description: "고령층 맞�� 금융 교육 프로그램 운영",
    },
    {
      id: 3,
      name: "종로 금융복지상담센터",
      type: "상담센터",
      region: "서울",
      address: "서울특별시 종로구 종로 789",
      phone: "02-3456-7890",
      hours: "평일 09:00 - 17:00",
      services: ["상담"],
      description: "1:1 맞춤 금융 상담 제공",
    },
    {
      id: 4,
      name: "수원 디지털금융지원센터",
      type: "금융교육센터",
      region: "경기",
      address: "경기도 수원시 팔달구 중부대로 101",
      phone: "031-1234-5678",
      hours: "평일 10:00 - 19:00",
      services: ["금융교육", "상담", "실습"],
      description: "디지털 금융 전문 교육 기관",
    },
    {
      id: 5,
      name: "부평구 시니어복지관",
      type: "복지관",
      region: "인천",
      address: "인천광역시 부평구 부평대로 202",
      phone: "032-2345-6789",
      hours: "평일 09:00 - 18:00, 토요일 09:00 - 13:00",
      services: ["금융교육"],
      description: "시니어 대상 금융 교육 특화",
    },
    {
      id: 6,
      name: "해운대 금융교육센터",
      type: "금융교육센터",
      region: "부산",
      address: "부산광역시 해운대구 해운대로 303",
      phone: "051-3456-7890",
      hours: "평일 09:00 - 18:00",
      services: ["금융교육", "상담", "실습"],
      description: "모바일뱅킹 실습 프로그램 상시 운영",
    },
  ];

  const filteredInstitutions = institutions.filter((inst) => {
    const matchesRegion = selectedRegion === "all" || inst.region === selectedRegion;
    const matchesSearch =
      searchQuery === "" ||
      inst.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inst.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case "금융교육센터":
        return "bg-blue-500";
      case "복지관":
        return "bg-green-500";
      case "상담센터":
        return "bg-purple-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">금융 지원 기관 안내</h2>
        <p className="text-lg text-gray-600">가까운 금융 교육 센터와 복지관을 찾아보세요</p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="기관명 또는 주소로 검색"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none text-lg"
            />
          </div>
        </div>

        {/* Region Filter */}
        <div>
          <h3 className="font-bold mb-3">지역 선택</h3>
          <div className="flex flex-wrap gap-3">
            {regions.map((region) => (
              <button
                key={region.id}
                onClick={() => setSelectedRegion(region.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  selectedRegion === region.id
                    ? "bg-blue-600 text-white shadow-lg scale-105"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {region.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-lg text-gray-600">
          <strong className="text-blue-600">{filteredInstitutions.length}개</strong>의 기관을 찾았습니다
        </p>
      </div>

      {/* Institutions List */}
      <div className="space-y-6">
        {filteredInstitutions.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <div className="text-gray-400 mb-4">
              <MapPin className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-bold text-gray-600 mb-2">검색 결과가 없습니다</h3>
            <p className="text-gray-500">다른 지역을 선택하거나 검색어를 변경해보세요</p>
          </div>
        ) : (
          filteredInstitutions.map((institution) => (
            <div
              key={institution.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-gray-100 hover:border-blue-200 transition-colors"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span
                        className={`${getTypeColor(
                          institution.type
                        )} text-white px-3 py-1 rounded-full text-sm font-semibold`}
                      >
                        {institution.type}
                      </span>
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-semibold">
                        {institution.region}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{institution.name}</h3>
                    <p className="text-gray-600 mb-4">{institution.description}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
                    <div>
                      <div className="text-sm text-gray-500 mb-1">주소</div>
                      <div className="text-gray-800">{institution.address}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
                    <div>
                      <div className="text-sm text-gray-500 mb-1">전화번호</div>
                      <div className="text-gray-800">{institution.phone}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
                    <div>
                      <div className="text-sm text-gray-500 mb-1">운영시간</div>
                      <div className="text-gray-800">{institution.hours}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
                    <div>
                      <div className="text-sm text-gray-500 mb-1">제공 서비스</div>
                      <div className="flex flex-wrap gap-2">
                        {institution.services.map((service, index) => (
                          <span
                            key={index}
                            className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-sm"
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                    <Phone className="w-5 h-5" />
                    전화하기
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors font-semibold">
                    <Navigation className="w-5 h-5" />
                    길찾기
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Info Section */}
      <div className="mt-12 bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 text-white">
        <h3 className="text-2xl font-bold mb-4">이용 안내</h3>
        <ul className="space-y-2 text-lg text-green-100">
          <li>• 대부분의 서비스는 무료로 제공됩니다</li>
          <li>• 방문 전 전화로 일정을 확인해주세요</li>
          <li>• 1:1 상담은 사전 예약이 필요할 수 있습니다</li>
          <li>• 신분증을 지참해주세요</li>
        </ul>
      </div>
    </div>
  );
}
