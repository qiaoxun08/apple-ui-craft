import type { ScenarioId } from '../../types';
import { ScenarioContent } from '../../components/ScenarioContent';
import './before-command.css';
import './before-trust.css';
import './before-motion.css';

export function BeforeFixture({ scenario }: { scenario: ScenarioId }) {
  return (
    <div className={`before-fixture before-${scenario}`}>
      <ScenarioContent scenario={scenario} />
    </div>
  );
}
