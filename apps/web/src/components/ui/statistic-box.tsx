// Components
import Card from "./card";

/** The properties required for the statistic box component. */
export interface StatisticBoxProperties {
  label: string;
  value: string;
}

/** A component for displaying a numerical statistic. */
const StatisticBox = ({ label, value }: StatisticBoxProperties) => (
  <Card
    className={
      "not-prose w-fit max-w-full rounded-xl border-secondary bg-black p-4 shadow-xs sm:p-5"
    }
  >
    <dl>
      <dt className={"text-sm font-medium wrap-break-word text-tertiary"}>{label}</dt>
      <dd
        className={"mt-1 text-display-xs font-semibold wrap-break-word text-primary tabular-nums"}
      >
        {value}
      </dd>
    </dl>
  </Card>
);

export default StatisticBox;
