export type genderCategory = "Male" | "Female" | "Non-Binary";

export interface StudentData {
  _id: string;
  image_url: string;
  gender: genderCategory;
  name: string;
  address: string;
  phoneNumber: string;
}