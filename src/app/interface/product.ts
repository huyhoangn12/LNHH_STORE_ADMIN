import { Author } from "./author";
import { BaseModel } from "./BaseModel";
import { Category } from "./category";
import { Publisher } from "./publisher";

export interface Product extends BaseModel {
  name: string;
  image: string;
  des: string;
  star: number;
  sell_price: number;
  author: Author;
  author_id: string;
  category: Category;
  category_id: string;
  stock_quantity: Number;
  publisher_id: string;
  publisher: Publisher;
  publish_date: string;
}
