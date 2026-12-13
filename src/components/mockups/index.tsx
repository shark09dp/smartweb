import type { MockupKey } from "@/content/profiles";
import { DashboardMock } from "./DashboardMock";
import { ScheduleMock } from "./ScheduleMock";
import { SCurveMock } from "./SCurveMock";
import { CashflowMock } from "./CashflowMock";
import { BudgetMock } from "./BudgetMock";
import { ArchitectureMock } from "./ArchitectureMock";

export const mockups: Record<MockupKey, () => React.JSX.Element> = {
  dashboard: DashboardMock,
  schedule: ScheduleMock,
  scurve: SCurveMock,
  cashflow: CashflowMock,
  budget: BudgetMock,
  architecture: ArchitectureMock,
};

export function Mockup({ name }: { name: MockupKey }) {
  const C = mockups[name];
  return <C />;
}
