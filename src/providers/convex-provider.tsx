import { env } from "@/env"
import { ConvexProvider as ConvexReactProvider } from "convex/react"
import { ConvexQueryClient } from "@convex-dev/react-query"

const convexQueryClient = new ConvexQueryClient(env.VITE_CONVEX_URL)

export function ConvexProvider({ children }: { children: React.ReactNode }) {
  return (
    <ConvexReactProvider client={convexQueryClient.convexClient}>
      {children}
    </ConvexReactProvider>
  )
}
