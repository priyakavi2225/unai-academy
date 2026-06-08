export interface College {
  id: string;
  name: string;
  category: "Engineering" | "Arts & Science" | "Commerce" | "Management" | "Technology";
  image: string;
  shortDescription: string;
  longDescription: string;
  programsOffered: string[];
  location: string;
  facilities: string[];
  establishmentYear: number;
  rating: number;
}

export interface School {
  id: string;
  name: string;
  type: "Primary School" | "Secondary School" | "Higher Secondary" | "International School";
  image: string;
  shortDescription: string;
  longDescription: string;
  programs: string[];
  facilities: string[];
  location: string;
  establishmentYear: number;
  curriculum: "CBSE" | "ICSE" | "IGCSE" | "State Board";
  rating: number;
}

export interface Testimonial {
  id: string;
  name: string;
  institution: string;
  image: string;
  role: "Student" | "Alumni";
  feedback: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "College" | "School" | "Library" | "Lab" | "Events";
  image: string;
}

export interface ContactMessage {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface ApplicationForm {
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  institutionType: "College" | "School";
  selectedInstitution: string;
  program: string;
  prevQualification: string;
  statement: string;
}
