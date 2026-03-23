export interface Pet {
  id: string;
  name: string;
  breed: string;
  age: string;
  gender: '公' | '母' | '未知';
  status: '待領養' | '觀察中' | '特殊照顧' | '已領養';
  image: string;
  description: string;
  traits: string[];
  weight?: string;
  location: string;
  healthReport?: {
    vaccination: string;
    sterilization: string;
    deworming: string;
    microchip: string;
  };
  story?: string;
  adoptionConditions?: string[];
}

export interface Application {
  id: string;
  petName: string;
  petImage: string;
  status: '審核中' | '面試已安排' | '已核准' | '已拒絕';
  progress: number;
}

export interface SuccessStory {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
}
