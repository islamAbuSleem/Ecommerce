import { Icon } from "@/components/ui/components/Icon";
import { relativeTime, reviewOutcomeCopy, type ReviewOutcome } from "../../components/adminConfig";

type Props = {
  outcome: ReviewOutcome;
};

export function ReviewOutcomeBanner({ outcome }: Props) {
  const copy = reviewOutcomeCopy(outcome.decision);

  return (
    <div className={`rounded-xl p-4 ${copy.tone}`}>
      <div className="flex items-center gap-2">
        <Icon size="sm">{copy.icon}</Icon>
        <p className="text-label-md">{copy.title}</p>
      </div>
      <p className="mt-1 text-caption">
        {copy.body}
        {outcome.decidedAt ? ` Decision recorded ${relativeTime(outcome.decidedAt)}.` : ""}
      </p>
    </div>
  );
}
