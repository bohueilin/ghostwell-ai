export type AuthorizedMissionView = {
  readonly caseId: string;
  readonly runId: string;
  readonly missionId: string;
  readonly disposition: "FIELD_VERIFICATION_RECOMMENDED";
  readonly authoritySource: "recorded_demo" | "authenticated_reviewer";
};
