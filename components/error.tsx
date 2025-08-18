import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Home, ArrowLeft, Search } from "lucide-react"

export default function NotFound({ error, statusCode }: { error: string, statusCode: number }) {
  return (
    <div className=" bg-black flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 bg-gray-900/50 border-gray-800 backdrop-blur-sm">
        <div className="text-center space-y-6">
          {/* 404 Number with gradient */}
          <div className="relative">
            <h1 className="text-8xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              404
            </h1>
            <div className="absolute inset-0 text-8xl font-bold text-blue-500/20 blur-sm">{statusCode}</div>
          </div>

          {/* Error Message */}
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-white">Error</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              {error}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              asChild
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white border-0 h-11"
            >
              <Link href="/" className="flex items-center justify-center gap-2">
                <Home className="w-4 h-4" />
                Go Home
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="flex-1 border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white h-11 bg-transparent"
            >
              <Link href="javascript:history.back()" className="flex items-center justify-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Go Back
              </Link>
            </Button>
          </div>

          {/* Search Suggestion */}
          <div className="pt-4 border-t border-gray-800">
            <p className="text-xs text-gray-500 mb-3">Or try searching for what you need</p>
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="text-blue-400 hover:text-blue-300 hover:bg-blue-950/50"
            >
              <Link href="/" className="flex items-center gap-2">
                <Search className="w-4 h-4" />
                Explore Feed
              </Link>
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
