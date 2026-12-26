import type { Metadata } from "next";
import { Questions } from "@/components/questions";
import { h1, wrap } from "@/components/ui";
import { questions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Questions",
  description: "Which factories VAN is for, what you need, who sees your data, and how to take it out again.",
};

export default function QuestionsPage() {
  return (
    <div className={`${wrap} pt-12 md:pt-20`}>
      <h1 className={h1}>Questions</h1>
      <div className="mt-12 md:mt-16">
        <Questions items={questions} />
      </div>
    </div>
  );
}
