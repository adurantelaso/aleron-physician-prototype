// The encounter brief has left the app (Jason, Nov 20, stage G): the Plan is the record and
// Kara is the conversation. Nothing in the app imports this file. It stays only because Kara's
// local service (tooling/karaBriefs.mjs, loaded by tooling/xaiVoiceTokenServer.mjs) still
// imports these two names from it, and the service is left as it is until it is cleaned up.
export { nextEncounter, visitEnd } from './nextVisit.js?v=amd-1';
