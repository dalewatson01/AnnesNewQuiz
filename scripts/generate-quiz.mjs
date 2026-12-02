// Anne's Daily Quiz - automatic generation DISABLED (3 Dec 2026).
// The weekly batch (prepared Saturdays, served from the quiz page) is now
// the only source of questions, and the 7am run never writes to GitHub.
// This script used to generate each day's set with an LLM, but the backup
// workflow never produced a set on its own and its failures emailed Dale
// at 2:30am. Kept as a no-op so the scheduled workflow runs green instead
// of failing; the 7am run is the safety net if a batch is missed.
// To re-enable: restore the previous version of this file from git history
// (backup saved at workspace/goals/daily-quiz-for-anne/hidden_files/
// generate-quiz.mjs.bak-2026-12-03).
console.log("Daily quiz backup generator is disabled - weekly batch is primary, nothing to do.");
