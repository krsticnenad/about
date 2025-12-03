export interface Benefit {
  included: boolean;
  benefit: string;
}
export interface PromoCardProps {
  promo?: boolean;
  credits: string;
  price: string;
  priceDescription: string;
  benefits?: any;
}
