export interface Blog {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  author: {
    _id: string;
    firstName: string;
    lastName: string;
    name?: string;
    avatar?: string;
  };
  featuredImage?: string;
  image?: string;
  thumbnail?: string;
  category: string;
  featured?: boolean;
  tags?: string[];
  isPublished: boolean;
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface BlogsResponse {
  success: boolean;
  count?: number;
  total?: number;
  totalPages?: number;
  currentPage?: number;
  data?: Blog[];
  blogs?: Blog[];
}

export interface BlogResponse {
  success: boolean;
  data: Blog;
}
