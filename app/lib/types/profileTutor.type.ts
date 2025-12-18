export interface ProfileTutor {
  id: number;
  name: string;
  image: string;
  universitas: string;
  link_image: string;
  jurusan: string;
  skill: string;
}

export interface ProfileTutorResponse {
  data: ProfileTutor[];
  message?: string;
}
