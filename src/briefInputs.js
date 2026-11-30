// What an encounter brief was prepared from. The brief has left the app (Jason, Nov 20, stage
// G) and nothing in the app imports this file. It stays only because Kara's local service
// (tooling/karaBriefs.mjs) still imports both names from it, and the service is left as it is
// until it is cleaned up. The visit record itself is built in recordOnFile.js.
import { recordForKara } from './encounterRecord.js?v=amd-1';
import { buildChartRecord, chartIdentifiers } from './karaChart.js?v=kara-chart-4';
import { encounterOf } from './nextVisit.js?v=amd-1';
export { visitRecordOnFile as briefVisitRecord } from './recordOnFile.js?v=amd-1';

// What the service is sent for a brief: the whole chart record with the visit record as
// Kara reads it, what names the patient, the physician's settings, and the visit.
export function briefRequestBody({ caseBundle, visitRecord = null, preferences = null, visit } = {}) {
  return {
    record: buildChartRecord(caseBundle, recordForKara(visitRecord)),
    identifiers: chartIdentifiers(caseBundle),
    preferences,
    encounter: encounterOf(visit)
  };
}
