import type { ScenarioId } from '../types';

export function ScenarioContent({ scenario }: { scenario: ScenarioId }) {
  if (scenario === 'trust') {
    return (
      <div className="scenario-content trust-scenario">
        <div className="scenario-heading">
          <div><span>Workspace access</span><h3>Invite a collaborator</h3></div>
          <span className="secure-badge">Private</span>
        </div>
        <label className="field">
          <span>Email address</span>
          <input type="email" defaultValue="alex@example.invalid" />
          <small>Invitation expires after seven days.</small>
        </label>
        <fieldset>
          <legend>Access level</legend>
          <div className="access-options">
            <button type="button" className="is-selected">Can edit</button>
            <button type="button">Can comment</button>
            <button type="button">View only</button>
          </div>
        </fieldset>
        <div className="scenario-actions">
          <button type="button" className="button button-secondary">Cancel</button>
          <button type="button" className="button button-primary">Send invitation</button>
        </div>
      </div>
    );
  }

  if (scenario === 'motion') {
    return (
      <div className="scenario-content motion-scenario">
        <div className="scenario-heading">
          <div><span>Continuity lab</span><h3>Move without losing context</h3></div>
          <span className="status-pill">Stable</span>
        </div>
        <div className="motion-track" aria-hidden="true">
          <span className="motion-orbit" />
          <i /><i /><i /><i /><i />
        </div>
        <div className="motion-dock">
          <button type="button">Home</button>
          <button type="button" className="is-active">Focus</button>
          <button type="button">Library</button>
          <button type="button">Settings</button>
        </div>
        <div className="motion-metrics">
          <span><small>Input</small><strong>Immediate</strong></span>
          <span><small>Interruption</small><strong>Safe</strong></span>
          <span><small>Reduced motion</small><strong>Clear</strong></span>
        </div>
      </div>
    );
  }

  return (
    <div className="scenario-content command-scenario">
      <div className="scenario-heading">
        <div><span>Command center</span><h3>Make the next decision obvious</h3></div>
        <button type="button" className="button button-primary">New task</button>
      </div>
      <div className="command-metrics">
        <article><span>Open loops</span><strong>04</strong><small>Two need attention</small></article>
        <article><span>Focus time</span><strong>3.8h</strong><small>On track today</small></article>
        <article><span>Confidence</span><strong>92%</strong><small>Evidence current</small></article>
      </div>
      <div className="command-list">
        <div><span className="priority-mark" /><strong>Clarify launch story</strong><small>Today</small><button type="button">Open</button></div>
        <div><span className="priority-mark" /><strong>Review interaction states</strong><small>Today</small><button type="button">Open</button></div>
        <div><span className="priority-mark" /><strong>Prepare release evidence</strong><small>Tomorrow</small><button type="button">Open</button></div>
      </div>
    </div>
  );
}
