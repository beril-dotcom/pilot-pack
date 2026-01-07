import { BusinessPlanPage1 } from "@/components/business-plan/page-1"
import { BusinessPlanPage2 } from "@/components/business-plan/page-2"

export default function Home() {
  return (
    <main className="min-h-screen bg-background py-8">
      <div className="flex flex-col items-center gap-8">
        <BusinessPlanPage1 />
        <BusinessPlanPage2 />
      </div>
    </main>
  )
}
