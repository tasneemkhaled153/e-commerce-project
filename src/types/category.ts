export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface SubCategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
}

export interface CategoriesResponse {
  results: number;
  data: Category[];
}

export interface CategoryResponse {
  data: Category;
}

export interface SubCategoriesResponse {
  results: number;
  data: SubCategory[];
}