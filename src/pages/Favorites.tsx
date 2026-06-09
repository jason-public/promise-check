import { useState } from "react"
import { motion } from "framer-motion"
import { Heart, ArrowRight } from "lucide-react"
import { MOCK_PLEDGES, CATEGORIES } from "@/data"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useBookmarks } from "@/hooks/useBookmarks"
import { PledgeDetailModal } from "@/components/PledgeDetailModal"

export default function FavoritesPage() {
  const { bookmarks, toggleBookmark } = useBookmarks()
  const [selectedPledgeId, setSelectedPledgeId] = useState<string | null>(null)
  const favoritePledges = MOCK_PLEDGES.filter(p => bookmarks.includes(p.id))

  return (
    <div className="py-12 md:py-20 mx-auto max-w-7xl px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl flex items-center gap-3">
          <Heart className="w-8 h-8 text-red-500 fill-red-500" />
          관심 공약
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          기대하거나 관심 있는 정책들을 모아볼 수 있습니다.
        </p>
      </div>

      {favoritePledges.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-2xl border border-gray-200">
          <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">저장된 관심 공약이 없습니다.</h2>
          <p className="text-gray-500">분야별·지역별 메뉴에서 관심 있는 공약의 하트 버튼을 눌러보세요.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {favoritePledges.map((pledge, idx) => (
            <motion.div
              key={pledge.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Card 
                onClick={() => setSelectedPledgeId(pledge.id)}
                className="h-full flex flex-col hover:shadow-md hover:border-primary/40 transition-all bg-white relative cursor-pointer group active:scale-[0.99]"
              >
                <CardHeader className="pb-4 flex-1">
                  <div className="flex justify-between items-start gap-4">
                    <Badge variant="outline" className="text-xs shrink-0">
                      {pledge.pledgeType === "category" ? (
                        <>
                          <span className="text-green-600 font-semibold">분야</span>
                          /{CATEGORIES.find(c => c.id === pledge.categoryId)?.title || ""}
                        </>
                      ) : (
                        <>
                          <span className="text-blue-600 font-semibold">지역</span>
                          /{pledge.region}
                        </>
                      )}
                    </Badge>
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        toggleBookmark(pledge.id)
                      }}
                      className="text-red-500 hover:text-red-600 transition-colors p-1 cursor-pointer"
                    >
                      <Heart className="w-5 h-5 fill-current" />
                    </button>
                  </div>
                  <CardTitle className="mt-4 text-base sm:text-lg font-bold text-gray-900 leading-tight group-hover:text-primary transition-colors">
                    {pledge.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0 pb-4 border-t border-slate-100 mt-auto flex flex-col">
                  <div className="flex items-center justify-between mt-3 mb-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className={`inline-block w-1.5 h-1.5 rounded-full ${
                        pledge.status === "완료" ? "bg-green-500" : pledge.status === "추진중" ? "bg-blue-500" : "bg-amber-500"
                      }`} />
                      <span className={`text-xs font-bold ${
                        pledge.status === "완료" ? "text-green-600" : pledge.status === "추진중" ? "text-blue-600" : "text-amber-600"
                      }`}>{pledge.status === "완료" ? "완료" : pledge.status === "추진중" ? "진행 중" : "계획"}</span>
                    </div>
                    <span className="text-xs text-slate-400 font-medium flex items-center gap-0.5 group-hover:text-primary group-hover:underline transition-all">
                      추진계획 보기 <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                  {/* 추진률 진행 바 */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-bold text-gray-400">
                      <span>추진율</span>
                      <span className={
                        pledge.status === "완료" ? "text-green-600" : pledge.status === "추진중" ? "text-blue-600" : "text-amber-600"
                      }>
                        {pledge.status === "완료" ? "100%" : pledge.status === "추진중" ? "65%" : "30%"}
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${
                          pledge.status === "완료" ? "bg-green-500" : pledge.status === "추진중" ? "bg-blue-500" : "bg-amber-500"
                        }`}
                        style={{ width: pledge.status === "완료" ? "100%" : pledge.status === "추진중" ? "65%" : "30%" }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      <PledgeDetailModal 
        pledgeId={selectedPledgeId}
        isOpen={selectedPledgeId !== null}
        onClose={() => setSelectedPledgeId(null)}
      />
    </div>
  )
}
