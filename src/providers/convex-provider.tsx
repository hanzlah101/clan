import { env } from "@/env"
import { ConvexProvider as ConvexReactProvider } from "convex/react"
import { ConvexQueryClient } from "@convex-dev/react-query"

const { convexClient } = new ConvexQueryClient(env.VITE_CONVEX_URL)

export function ConvexProvider({ children }: { children: React.ReactNode }) {
  return (
    <ConvexReactProvider client={convexClient}>{children}</ConvexReactProvider>
  )
}
