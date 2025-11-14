import { CrudPage } from "../components/CrudPage";
import { mockPolicyVotes } from "../data/mockPolicyVotes";
import { mockPolicies } from "../data/mockPolicies";
import { mockCitizens } from "../data/mockCitizens";

const voteOptions = ["Approve", "Oppose", "Abstain"];

export const PolicyVotesPage = () => {
  const columns = [
    { key: "policy", label: "Policy" },
    { key: "citizen", label: "Citizen" },
    { key: "vote", label: "Vote" },
    { key: "date", label: "Date" },
  ];

  const data = mockPolicyVotes.map((vote) => ({
    policy: vote.policy,
    citizen: vote.citizen,
    vote: vote.vote,
    date: vote.date,
  }));

  return (
    <CrudPage
      title="Policy votes"
      description="Votes linked to policies and citizens."
      columns={columns}
      data={data}
      sortOptions={[
        { label: "Most recent", value: "date-desc" },
        { label: "Policy", value: "policy" },
        { label: "Vote type", value: "vote" },
      ]}
      filters={
        <div className="filter-group">
          <label>
            Policy
            <select>
              <option value="">All policies</option>
              {mockPolicies.map((policy) => (
                <option key={policy.title} value={policy.title}>
                  {policy.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            Vote
            <select>
              <option value="">Any vote</option>
              {voteOptions.map((vote) => (
                <option key={vote} value={vote}>
                  {vote}
                </option>
              ))}
            </select>
          </label>
        </div>
      }
      insertFields={[
        {
          name: "policy",
          label: "Policy",
          type: "select",
          options: mockPolicies.map((policy) => ({ label: policy.title, value: policy.title })),
        },
        {
          name: "citizen",
          label: "Citizen",
          type: "select",
          options: mockCitizens.map((citizen) => ({ label: citizen.id, value: citizen.id })),
        },
        {
          name: "vote",
          label: "Vote",
          type: "select",
          options: voteOptions.map((vote) => ({ label: vote, value: vote })),
        },
        { name: "date", label: "Date", type: "text", placeholder: "2024-03-02" },
      ]}
      bulkLabels={{
        secondary: "Change vote outcome",
      }}
      createRow={(values) => ({
        policy: values.policy || "Policy",
        citizen: values.citizen || "Citizen",
        vote: values.vote || "Approve",
        date: values.date || new Date().toISOString().slice(0, 10),
      })}
      bulkEditColumnKey="vote"
      sqlSnippet={`SELECT pol.Title, vote.CitizenId, vote.Decision, vote.VoteDate
FROM POLICYVOTE AS vote
JOIN POLICY AS pol ON pol.Id = vote.PolicyId
ORDER BY vote.VoteDate DESC;`}
    />
  );
};
