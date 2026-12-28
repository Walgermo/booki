/**
 * @booki-aui/primitives/auditing: the controls for auditing. Workpapers,
 * findings, evidence, attestation and requests to the client.
 * Built on `@booki-aui/primitives/base`.
 */
// Brings ui-sdk's public renderer types into the build, so the emitted
// declarations name them from "@ui-sdk/core/renderer" rather than inlining
// ui-sdk's private files.
import type {} from "@ui-sdk/core/renderer";

export {
  type AttestationStatusValue,
  type AgentItem as AttestationStatusAgentItem,
  type AttestationStatusOptions,
  type AttestationStatusState,
  statusLabelFor,
  attestationStatus,
} from "./attestation-status.js";
export {
  type Options as AuditFindingsOptions,
  type FindingEvidence,
  FINDING_FORMAT,
  nextFindingId,
  auditFindings,
} from "./audit-findings.js";
export {
  type Options as AuditWorkpaperOptions,
  type DrawSampleOptions,
  figures,
  signed,
  auditWorkpaper,
} from "./audit-workpaper.js";
export {
  type Options as ClientRequestsOptions,
  REQUEST_FORMAT,
  nextRequestId,
  clientRequests,
} from "./client-requests.js";
export {
  type Options as EvidenceListOptions,
  evidenceList,
} from "./evidence-list.js";

export { evidenceViewer } from "./evidence-viewer.js";
