import {
  IconBriefcase,
  IconMapPin,
  IconRecharging,
  IconSearch,
} from "@tabler/icons-react";

const dropdownData = [
  { title: "Job Title", icon: IconSearch, options: ["Designer", "Developer", "Marketing Specialist", "Data Analyst", "Sales Executive", "Content Writer", "Product Manager", "Customer Support"] },

  { title: "Location", icon: IconMapPin, options: ["Delhi", "New York", "Berlin", "Tokyo", "Sydney", "Toronto", "San Francisco", "London", "Remote", "Seattle", "Cupertino","Hyderabad","Bangalore"] },

  { title: "Experience", icon: IconBriefcase, options: ["Entry Level", "Intermediate", "Expert"] },

  { title: "Job Type", icon: IconRecharging, options: ["Full Time", "Part Time", "Contract", "Freelance", "Internship"] },
];

const jobList = [
  {
    jobTitle: "Product Designer",
    company: "Meta",
    applicants: 25,
    experience: "Entry Level",
    jobType: "Full-Time",
    location: "New York",
    package: "32 LPA",
    postedDaysAgo: 12,

    description:
      "Meta is seeking a Product Designer to join our team. You'll be working on designing user-centric interfaces for our blockchain wallet platform. This is an excellent opportunity for entry-level designers to grow their skills in a dynamic environment.",
  },

  {
    jobTitle: "Sr. UX Designer",
    company: "Netflix",
    applicants: 14,
    experience: "Expert",
    jobType: "Part-Time",
    location: "San Francisco",
    package: "48 LPA",
    postedDaysAgo: 5,

    description:
      "Netflix is looking for a Sr. UX Designer to enhance our user experience on streaming platforms. Ideal candidates will have extensive experience in user research and interaction design.",
  },

  {
    jobTitle: "Product Designer",
    company: "Microsoft",
    applicants: 58,
    experience: "Intermediate",
    jobType: "Full-Time",
    location: "Remote",
    package: "35 LPA",
    postedDaysAgo: 4,

    description:
      "Join Microsoft as a Product Designer and contribute to our new Lightspeed LA studio. We're looking for designers who can create intuitive and compelling gaming experiences.",
  },

  {
    jobTitle: "SMM Manager",
    company: "Spotify",
    applicants: 73,
    experience: "Intermediate",
    jobType: "Full-Time",
    location: "Delhi",
    package: "34 LPA",
    postedDaysAgo: 8,

    description:
      "Spotify is looking for an SMM Manager to lead our social media marketing efforts in Delhi. You will create and manage campaigns to promote our music streaming service.",
  },

  {
    jobTitle: "Frontend Developer",
    company: "Amazon",
    applicants: 50,
    experience: "Intermediate",
    jobType: "Full-Time",
    location: "Seattle",
    package: "36 LPA",
    postedDaysAgo: 10,

    description:
      "Amazon is looking for a Frontend Developer to build and maintain our customer-facing applications. You will work with a dynamic team to create seamless web applications.",
  },

  {
    jobTitle: "iOS Developer",
    company: "Apple",
    applicants: 30,
    experience: "Expert",
    jobType: "Full-Time",
    location: "Cupertino",
    package: "42 LPA",
    postedDaysAgo: 7,

    description:
      "Apple is seeking an iOS Developer to join our team in Cupertino. You will work on developing cutting-edge applications for iOS devices.",
  },
  {
    jobTitle: "Software Engineer",
    company: "Google",
    applicants: 42,
    experience: "Intermediate",
    jobType: "Full-Time",
    location: "Bangalore",
    package: "40 LPA",
    postedDaysAgo: 6,

    description:
      "Google is hiring a Software Engineer to develop scalable and innovative solutions for millions of users worldwide. You will collaborate with cross-functional teams to build high-performance applications.",
  },

  {
    jobTitle: "UI/UX Designer",
    company: "Adobe",
    applicants: 28,
    experience: "Expert",
    jobType: "Full-Time",
    location: "Hyderabad",
    package: "38 LPA",
    postedDaysAgo: 3,

    description:
      "Adobe is seeking a UI/UX Designer to create engaging and user-friendly digital experiences. You will work closely with product and development teams to design modern creative solutions.",
  }
];

export { dropdownData, jobList };