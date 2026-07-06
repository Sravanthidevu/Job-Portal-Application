import { IconBriefcase, IconMapPin } from "@tabler/icons-react";

const fields = [
  {label: "Job Title", placeholder: "Enter Job Title",options: ["Software Engineer","Content Writer","Customer Support Specialist",],
    leftSection: IconBriefcase,
  },
  {
    label: "Company",placeholder: "Enter Company Name",options: ["Google","Microsoft","Meta",
      "Netflix","Adobe","Facebook","Spotify"],leftSection:IconBriefcase,
  },
  {
    label: "Location",placeholder: "Enter Job Location",options: [
      "Delhi","New York","San Francisco","London","Berlin","Tokyo","Sydney","Toronto",
    ],leftSection: IconMapPin,
  },
];

export default fields;