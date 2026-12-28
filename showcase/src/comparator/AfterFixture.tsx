import type { ScenarioId } from '../types';
import { ScenarioContent } from '../components/ScenarioContent';

export function AfterFixture({ scenario }: { scenario: ScenarioId }) {
  return (
    <div className={`scenario-frame scenario-${scenario}`} data-token-demo="token-driven result">
      <ScenarioContent scenario={scenario} />
    </div>
  );
}
