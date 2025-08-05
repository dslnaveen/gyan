export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  profileImage: string;
  availabilityStatus: string;
  schedule: {
    day: string;
    slots: string[];
  }[];
}
