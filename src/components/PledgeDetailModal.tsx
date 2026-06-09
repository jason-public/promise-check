import React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  X, Calendar, Landmark, MapPin, Grid, Heart, CheckCircle2, 
  HelpCircle, Sparkles, TrendingUp, CircleAlert, Layers, Users
} from "lucide-react"
import { MOCK_PLEDGES, CATEGORIES } from "@/data"
import { Badge } from "@/components/ui/badge"
import { useBookmarks } from "@/hooks/useBookmarks"

interface PledgeDetailModalProps {
  pledgeId: string | null
  isOpen: boolean
  onClose: () => void
}

export function PledgeDetailModal({ pledgeId, isOpen, onClose }: PledgeDetailModalProps) {
  const { toggleBookmark, isBookmarked } = useBookmarks()

  if (!pledgeId) return null

  const pledge = MOCK_PLEDGES.find(p => p.id === pledgeId)
  if (!pledge) return null

  const category = CATEGORIES.find(c => c.id === pledge.categoryId)

  // Status mapping
  const getStatusConfig = (status: string) => {
    switch (status) {
      case "완료":
        return { 
          label: "완료", 
          color: "bg-green-500", 
          textColor: "text-green-600",
          bgColor: "bg-green-50",
          progress: 100, 
          desc: "목표를 상회하여 이행 완료되었거나, 성실하게 사업이 최종 반영 및 완결되었습니다."
        }
      case "추진중":
        return { 
          label: "추진 중", 
          color: "bg-blue-500", 
          textColor: "text-blue-600",
          bgColor: "bg-blue-50",
          progress: 65, 
          desc: "현재 사전 실사 및 기초 협의를 마치고 세부 설계가 정상적으로 진행 중입니다." 
        }
      case "예산확보":
      default:
        return { 
          label: "예산 확보", 
          color: "bg-amber-500", 
          textColor: "text-amber-600",
          bgColor: "bg-amber-50",
          progress: 30, 
          desc: "타당성 조사 및 자금 확보 방안이 통과되어 실효성 연구 용역 및 부지 점검을 앞두고 있습니다." 
        }
    }
  }

  const statusConfig = getStatusConfig(pledge.status)

  // Generate simulated description for empty/rough mock description fields
  const generateDescription = (title: string, dept: string) => {
    if (title.includes("GTX") || title.includes("철도") || title.includes("노선") || title.includes("연장")) {
      return `남양주시의 광역 대중교통 인프라를 대대적으로 혁신하는 사업입니다. 서울 접근성을 30분대 내외로 대폭 단축하고, 출퇴근 시간 혼잡률을 획기적으로 낮추어 시민들의 정주 만족도를 격상하는 대표적 공약입니다. 차질 없는 주간 및 야간 교통망 연계, 조기 착공과 안정적인 예산 심의 통과를 위해 전방위적인 대응을 펼치고 있습니다.`
    }
    if (title.includes("주차장") || title.includes("차고지") || title.includes("도로") || title.includes("신호") || title.includes("정체")) {
      return `주거 및 상권 밀집 중심지의 고질적인 정체와 주차 사각지대를 대대적으로 해소하기 위한 정책입니다. 주민 의견 수렴 절차를 적극 가동하여 현실성 높은 주차 공간을 우선 확보하고, AI 신호 체계 정비와 유휴부지 활용 등을 연계한 세부 이행안을 추진해 나가고 있습니다.`
    }
    if (title.includes("청년") || title.includes("창업") || title.includes("스타트업")) {
      return `남양주가 직주근접의 활기 찬 미래 선도 자족도시로 도약하기 위한 청년 맞춤형 일자리·주거 패키지 공약입니다. 실전에 바로 적용 가능한 경영 아카데미, 역세권 저금리 안심 주가 지원, 정장 대여 등 다각적인 디딤돌 제도를 유기적으로 엮어 청년 성장을 적극 지원합니다.`
    }
    if (title.includes("돌봄") || title.includes("어린이집") || title.includes("장애인") || title.includes("어르신") || title.includes("병원") || title.includes("복지")) {
      return `시민생애 전 주기별, 소외 없이 온기를 느끼는 든든한 맞춤 복지 안전망을 구축하는 핵심 과제입니다. 의료 사각지대를 없애고 아이 키우기 좋은 환경 및 시니어의 건강하고 즐거운 교류 여건을 조속히 현실화하는 탄탄한 실행 절차가 구체화되고 있습니다.`
    }
    if (title.includes("문화") || title.includes("관광") || title.includes("박물관") || title.includes("축제")) {
      return `풍부한 생태자원과 풍성한 지역 역사 자산을 연계하여 일상에 문화와 예술이 넘쳐나는 매력 으뜸도시를 지향합니다. 대형 문화 시설 건립과 랜드마크성 테마가 있는 가로 보행조성을 통해 시민의 행복 및 상권 유입을 견인하는 중요한 전략입니다.`
    }
    return `본 '${title}' 사업은 오랜 기간 시정에 참여해 주신 수많은 시민 여러분들과 각계 전문가 분들의 의견을 집약하여 탄생한 소중한 서약입니다. 당선인의 행정 철학인 '#소통행정'과 '#투명남양주' 가치 아래, 유관 기관과의 신속한 상호 협정을 체결하고 면밀한 성과 관리를 적용하여 적기에 완료할 계획입니다.`
  }

  const displayDescription = generateDescription(pledge.title, pledge.department)

  // Determine milestone states based on pledge progress/status
  const getMilestones = (status: string) => {
    const isCompleted = status === "완료"
    const isActive = status === "추진중"
    
    return [
      {
        step: "1단계",
        title: "기획 수립 및 주민공청회 의견 수렴",
        date: "2026.07 ~ 2026.12",
        status: "완료",
        color: "text-green-600 bg-green-50 border-green-200",
        desc: "시민 소통 및 간담회를 완료하고 실행 기본서 작성을 끝마쳤습니다."
      },
      {
        step: "2단계",
        title: "소요 예산 국도비 지원 협의 및 의회 심의",
        date: "2027.01 ~ 2027.06",
        status: isCompleted || isActive ? "완료" : "진행중",
        color: isCompleted || isActive ? "text-green-600 bg-green-50 border-green-200" : "text-blue-600 bg-blue-50 border-blue-200 animate-pulse",
        desc: isCompleted || isActive ? "본격적인 집행 예산 수립 및 관계 부처 1차 자금 편성 승인이 완료되었습니다." : "지방의회 및 상급 단체와의 연도별 분담금 지원 협의를 성실히 전개 중입니다."
      },
      {
        step: "3단계",
        title: "세부 설계 및 기술 안전성 협정 체결",
        date: "2027.07 ~ 2027.12",
        status: isCompleted ? "완료" : isActive ? "진행중" : "대기",
        color: isCompleted ? "text-green-600 bg-green-50 border-green-200" : isActive ? "text-blue-600 bg-blue-50 border-blue-200 animate-pulse" : "text-gray-400 bg-gray-50 border-gray-100",
        desc: isCompleted ? "상세 행정 디자인과 전문적인 지침 고시 및 부지 용도 절차가 모두 매듭지어졌습니다." : isActive ? "세부 인허가 타당성과 기술 용역을 정기적으로 점검하며 설계를 보완해 나가는 단계입니다." : "사전 연구용역 결과 승인 및 1차 예산 확정이 완료된 후 본격 착수 예정입니다."
      },
      {
        step: "4단계",
        title: "실질 공사 착공 및 시행 완료 보고",
        date: pledge.schedule.split("~")[1]?.trim() || "2028.12",
        status: isCompleted ? "완료" : "대기",
        color: isCompleted ? "text-green-600 bg-green-50 border-green-200" : "text-gray-400 bg-gray-50 border-gray-100",
        desc: isCompleted ? "최종 적용이 끝나 시민 편익 환원이 진행 중이며 보완 점검을 실시하고 있습니다." : "모든 전 단계 이정이 안착된 후 최종 성실하게 시공 및 제도 집행 시행을 매듭짓겠습니다."
      }
    ]
  }

  const milestones = getMilestones(pledge.status)

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10 text-gray-900 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100]"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative z-[101] w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-[90vh] md:max-h-[85vh]"
          >
            {/* Header Section */}
            <div className="p-6 sm:p-8 bg-slate-50 border-b border-gray-100 relative shrink-0">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-800 bg-slate-100/50 hover:bg-slate-200/55 rounded-full transition-all focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="outline" className="text-xs bg-white text-slate-700 font-semibold border-slate-200 py-1 px-2.5">
                  {pledge.pledgeType === "category" ? (
                    <span className="flex items-center gap-1">
                      <Grid className="w-3 h-3 text-primary" />
                      분야별 약속 • {category?.title}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-emerald-600" />
                      지역별 약속 • {pledge.region}
                    </span>
                  )}
                </Badge>
                <button
                  onClick={() => toggleBookmark(pledge.id)}
                  className="p-1 px-2.5 rounded-full border border-slate-200 bg-white hover:border-red-300 transition-colors flex items-center gap-1 text-xs text-slate-500 hover:text-red-500 cursor-pointer"
                >
                  <Heart className={`w-3.5 h-3.5 ${isBookmarked(pledge.id) ? "fill-red-500 text-red-500" : ""}`} />
                  {isBookmarked(pledge.id) ? "관심 공약등록" : "관심 공약"}
                </button>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-snug text-balance">
                {pledge.title}
              </h2>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8">
              {/* Progress & Current Status Banner */}
              <div className={`p-5 rounded-2xl ${statusConfig.bgColor} border border-dashed border-gray-200/80`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`w-3 h-3 rounded-full ${statusConfig.color}`} />
                    <span className={`font-bold text-base ${statusConfig.textColor}`}>이행 현황: {statusConfig.label}</span>
                  </div>
                  <span className="text-sm font-extrabold text-slate-700">{statusConfig.progress}% 추진율</span>
                </div>
                {/* Progress bar */}
                <div className="w-full bg-slate-200/60 rounded-full h-2 overflow-hidden mb-3">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${statusConfig.progress}%` }}
                    transition={{ delay: 0.1, duration: 0.8 }}
                    className={`h-full rounded-full ${statusConfig.color}`}
                  />
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  {statusConfig.desc}
                </p>
              </div>

              {/* Main Policy Detail Summary */}
              <div>
                <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  공약 개요 및 상생 효과
                </h3>
                <div className="text-sm text-slate-600 leading-relaxed bg-slate-50/50 p-4 border border-slate-100 rounded-2xl whitespace-pre-line text-justify font-normal">
                  {displayDescription}
                </div>
              </div>

              {/* Core Attributes Grid */}
              <div>
                <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-2 mb-3">
                  <Layers className="w-4 h-4 text-primary" />
                  핵심 시정 세부 데이터
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 bg-slate-50/50 p-4 border border-slate-100 rounded-2xl">
                    <Calendar className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-gray-400 font-semibold">추진 기간 지정</div>
                      <div className="text-sm font-bold text-slate-800 mt-0.5">{pledge.schedule}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-slate-50/50 p-4 border border-slate-100 rounded-2xl">
                    <Landmark className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-gray-400 font-semibold">주요 예산 조달</div>
                      <div className="text-sm font-bold/90 text-slate-800 mt-0.5">{pledge.budget}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-slate-50/50 p-4 border border-slate-100 rounded-2xl">
                    <HelpCircle className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-gray-400 font-semibold">주무/총괄부서</div>
                      <div className="text-sm font-bold text-slate-800 mt-0.5">{pledge.department}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-slate-50/50 p-4 border border-slate-100 rounded-2xl">
                    <Users className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-gray-400 font-semibold">혜택 수혜 대상</div>
                      <div className="text-sm font-bold text-slate-800 mt-0.5">{pledge.targetAge || "전체 시민"}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Milestones timeline */}
              <div>
                <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-2 mb-4">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                  단계별 세부 이행 계획 (로드맵)
                </h3>
                <div className="relative border-l-2 border-slate-150 pl-5 ml-2.5 space-y-6">
                  {milestones.map((m, i) => (
                    <div key={i} className="relative">
                      {/* Timeline Dot icon */}
                      <span className="absolute -left-[31px] top-1.5 flex items-center justify-center bg-white rounded-full p-0.5 z-10">
                        {m.status === "완료" ? (
                          <CheckCircle2 className="w-5 h-5 text-green-500 bg-white" />
                        ) : m.status === "진행중" ? (
                          <span className="w-4 h-4 rounded-full bg-blue-500 border-2 border-white ring-2 ring-blue-200/50 block" />
                        ) : (
                          <span className="w-3.5 h-3.5 rounded-full bg-slate-300 border border-white block" />
                        )}
                      </span>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-extrabold uppercase px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded text-slate-500">
                            {m.step}
                          </span>
                          <span className="text-xs text-gray-400 font-semibold">{m.date}</span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-800 mt-1">{m.title}</h4>
                        <p className="text-xs text-slate-500 mt-1 font-medium leading-relaxed">
                          {m.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Close Button Footer */}
            <div className="p-4 sm:p-6 bg-slate-50 border-t border-gray-100 flex justify-end shrink-0">
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 transition-colors shadow-sm cursor-pointer"
              >
                닫기
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
