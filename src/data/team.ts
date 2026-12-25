export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  objectPosition?: string;
  accent: string;
  /** Add the team member's LinkedIn profile URL here when ready (e.g. "https://www.linkedin.com/in/...") */
  linkedinUrl: string;
}

const peopleImg = (filename: string) =>
  `/images/peoples/${encodeURIComponent(filename)}`;

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "poovarasan-l",
    name: "POOVARASAN L",
    role: "Founder & CEO",
    image: peopleImg("POOVARASAN L - Founder & CEO.jpeg"),
    objectPosition: "object-top",
    accent: "from-[#06F2FF] to-[#00AFFF]",
    linkedinUrl:
      "https://www.linkedin.com/in/poovarasan-l-8aba94385?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: "saravanan-a",
    name: "SARAVANAN A",
    role: "Co-Founder & CIO",
    image: peopleImg("SARAVANAN A - Co-Founder & CIO.jpeg"),
    objectPosition: "object-top",
    accent: "from-[#00AFFF] to-[#0264E2]",
    linkedinUrl:
      "https://www.linkedin.com/in/saravanan-a-797887355?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: "raghul-t-m",
    name: "RAGHUL T M",
    role: "Director & CTO",
    image: peopleImg("RAGHUL T M - Director & CTO.jpeg"),
    objectPosition: "object-top",
    accent: "from-[#0264E2] to-[#4F46E5]",
    linkedinUrl:
      "https://www.linkedin.com/in/rahul-manohar-85a050386?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: "yokesh-j",
    name: "YOKESH J",
    role: "Director & CRDO",
    image: peopleImg("YOKESH J - Director & CRDO.jpeg"),
    objectPosition: "object-top",
    accent: "from-[#3B5BDB] to-[#662CF9]",
    linkedinUrl:
      "https://www.linkedin.com/in/yokesh-j-64917b300?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: "santhosh-s",
    name: "SANTHOSH S",
    role: "Chief Hardware Engineering Officer",
    image: peopleImg("SANTHOSH S - Chief Hardware Engineering Officer.jpeg"),
    objectPosition: "object-top",
    accent: "from-[#662CF9] to-[#7905C2]",
    linkedinUrl:
      "https://www.linkedin.com/in/santhosh-s-047a913a9?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: "tamilarasan-s",
    name: "TAMILARASAN S",
    role: "Chief Mechanical Engineering Officer",
    image: peopleImg("TAMILARASAN S - Chief Mechanical Engineering Officer.jpeg"),
    objectPosition: "object-top",
    accent: "from-[#06F2FF] to-[#0264E2]",
    linkedinUrl:
      "https://www.linkedin.com/in/tamilarasan-s-mass-8357b7271?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: "venkatesh-k-s",
    name: "VENKATESH K S",
    role: "Chief R&D Officer",
    image: peopleImg("VENKATESH K S - Chief R&D Officer.jpeg"),
    objectPosition: "object-[50%_20%]",
    accent: "from-[#0264E2] to-[#662CF9]",
    linkedinUrl:
      "https://www.linkedin.com/in/venkatesh-k-s-8535a1385?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: "mansur-j",
    name: "MANSUR J",
    role: "Chief Marketing Officer",
    image: peopleImg("MANSUR J - Chief Marketing Officer.jpeg"),
    objectPosition: "object-top",
    accent: "from-[#662CF9] to-[#7905C2]",
    linkedinUrl:
      "https://www.linkedin.com/in/mansur-j-70a303395?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
];
