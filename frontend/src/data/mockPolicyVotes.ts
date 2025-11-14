export type PolicyVoteRow = {
  policy: string;
  citizen: string;
  vote: "Approve" | "Oppose" | "Abstain";
  date: string;
};

export const mockPolicyVotes: PolicyVoteRow[] = [
  { policy: "Green Port Logistics", citizen: "C-1001", vote: "Approve", date: "2024-03-02" },
  { policy: "Grid Modernization Fund", citizen: "C-1008", vote: "Oppose", date: "2024-03-05" },
  { policy: "Green Port Logistics", citizen: "C-1014", vote: "Approve", date: "2024-03-06" },
  { policy: "Export Acceleration", citizen: "C-1023", vote: "Abstain", date: "2023-09-12" },
];
