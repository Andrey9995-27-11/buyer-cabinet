import scenariosJson from './scenarios.json';
import type { Scenario, ScenarioId } from '../types';

export { order } from './mapOrder';

export const scenarios = scenariosJson as unknown as Scenario[];

/** Основной демонстрационный сценарий — подобрано 9 из 10 позиций. */
export const DEFAULT_SCENARIO_ID: ScenarioId = 'processing';

export function getScenario(id: ScenarioId): Scenario {
  return scenarios.find((scenario) => scenario.id === id) ?? scenarios[0];
}
