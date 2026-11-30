// A patient's visit record as it stands at `now`: what this device kept (`kept`, an empty
// record when it kept nothing) with the record system's history from the workspace file,
// its notes and visits on file and its orders. Without the workspace file it is what was
// kept. `signer` is the physician signed in, who signed what the record system holds.
//
// Nothing here reads the browser, the network or a file: the page gives what it read, and
// the moment the record is read at.
import { emptyRecord, historyFromFile, historyFromSchedule, ordersFromFile, withHistory } from './encounterRecord.js?v=amd-1';

export function visitRecordOnFile({ preview = null, kept = null, patientId, now = Date.now(), signer = null } = {}) {
  const record = kept ?? emptyRecord(patientId);
  if (!preview) return record;
  const at = new Date(now).getTime();
  return withHistory(record, [
    ...historyFromFile(preview.notesOnFile?.[patientId], patientId, signer, at),
    ...historyFromSchedule(preview.visits, preview.visitNotes ?? {}, patientId, at, signer)
  ], ordersFromFile(preview.ordersOnFile?.[patientId], patientId, signer, at));
}
