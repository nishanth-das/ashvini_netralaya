export interface Doctor {
  id: string;
  name: string;
  qualifications: string;
  degreesLine1?: string;
  degreesLine2?: string;
  role: string;
  department: string;
  departmentLine1?: string;
  departmentLine2?: string;
  image: string;
  isVisiting?: boolean;
}

export const inHouseDoctors: Doctor[] = [
  {
    id: "dr-anurag-majumdar",
    name: "Dr. Anurag Majumdar",
    qualifications: "MBBS, MS",
    role: "Chairman & CEO",
    department: "Chief Phaco-Refractive Surgeon",
    image: "/images/DrAnuragMajumder.webp",
  },
  {
    id: "dr-subrata-saha",
    name: "Dr. Subrata Saha",
    qualifications: "MBBS, MS",
    role: "Chief Operating Officer",
    department: "Senior Phaco-Refractive Surgeon",
    image: "/images/Dr-Subrata.webp",
  },
  {
    id: "dr-subhankar-debnath",
    name: "Dr. Subhankar Debnath",
    qualifications: "MBBS, MS",
    role: "Head of Community Partnerships",
    department: "Senior Phaco-Refractive and Oculoplasty Surgeon",
    image: "/images/AN-New-Creative-Format-29.webp",
  },
  {
    id: "dr-dipanjali-majumder",
    name: "Dr. Dipanjali Majumder",
    qualifications: "MBBS, MS, Fellowship in Glaucoma",
    role: "Senior Glaucoma & Phaco Surgeon",
    department: "",
    image: "/images/Dipanjali.webp",
  },
  {
    id: "dr-sanjay-anant-mahadik",
    name: "Dr. Sanjay Anant Mahadik",
    qualifications: "MBBS, DO, DNB, FMRF",
    role: "Senior Phaco-Refractive & Cornea Surgeon",
    department: "",
    image: "/images/Sanjay_Anant.webp",
  },
  {
    id: "dr-paruldeep-chakma",
    name: "Dr. Paruldeep Chakma",
    qualifications: "MBBS, MS, FAEH (Glaucoma)",
    role: "Chief Glaucoma & Phaco Surgeon",
    department: "",
    image: "/images/Dr-paruldeep.webp",
  },
  {
    id: "dr-paichainda-mog",
    name: "Dr. Paichainda Mog",
    qualifications: "MBBS, MS",
    role: "Chief Paediatric Ophthalmology and Squint Surgeon",
    department: "",
    image: "/images/Paichanda-Mog.webp",
  },
];

export const visitingConsultants: Doctor[] = [
  {
    id: "dr-isha-agarwalla",
    name: "Dr. Isha Agarwalla",
    qualifications: "MBBS, DNB (Ophthalmology)",
    degreesLine1: "MBBS",
    degreesLine2: "DNB (Ophthalmology)",
    role: "Consultant Ophthalmologist",
    department: "Phaco & Oculoplasty Surgery",
    image: "/images/WhatsApp-Image-2023-02-08-at-3.27.13-PM.webp",
    isVisiting: true,
  },
  {
    id: "dr-kaushick-biswas",
    name: "Dr. Kaushick Biswas",
    qualifications: "MBBS, MS, DNB",
    degreesLine1: "MBBS, MS",
    degreesLine2: "DNB (Vitreo-Retina)",
    role: "Vitreo-retinal Surgeon",
    department: "Retina & Vitreous Surgery",
    image: "/images/Dr-Kaushick-1.webp",
    isVisiting: true,
  },
  {
    id: "dr-surendra-prakash",
    name: "Dr. Surendra Prakash",
    qualifications: "MBBS, MS (Ophthalmology)",
    degreesLine1: "MBBS",
    degreesLine2: "MS (Ophthalmology)",
    role: "Vitreo-retina Specialist",
    department: "Fellowship in Vitreo-retina",
    image: "/images/Surendra-Prakash.webp",
    isVisiting: true,
  },
  {
    id: "dr-john-sarkar",
    name: "Dr. John Sarkar",
    qualifications: "MBBS, DO, MS (Ophthal) FAIMPR (Cornea)",
    degreesLine1: "MBBS, DO, MS (Ophthal)",
    degreesLine2: "FAIMPR (Cornea)",
    role: "Cornea Surgeon",
    department: "Cornea & External Eye Diseases",
    image: "/images/AN-New-Format-25-32.webp",
    isVisiting: true,
  },
  {
    id: "dr-asmita-saha",
    name: "Dr. Asmita Saha",
    qualifications: "MBBS, DNB (Ophthalmology), FVRS",
    degreesLine1: "MBBS, DNB (Ophthalmology)",
    degreesLine2: "FVRS (Vitreo-Retina)",
    role: "Senior Vitreoretinal Surgeon",
    department: "Senior Vitreoretinal Surgeon",
    image: "/images/ASMITA.webp",
    isVisiting: true,
  },
];
