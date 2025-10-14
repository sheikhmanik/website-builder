import AiAgent from "@/components/ai-agent/AiAgent";
import { Suspense } from "react";

export default function AiAgentPage() {
  return (
    <Suspense>
      <AiAgent />
    </Suspense>
  );
}
