import { Smile, Utensils, TrendingUp, HelpCircle, CreditCard, Coins, LucideProps } from "lucide-react";

interface IconRendererProps extends Omit<LucideProps, 'ref'> {
  name: string;
  id?: string;
}

export default function IconRenderer({ name, id, ...props }: IconRendererProps) {
  const finalId = id || "icon";
  switch (name) {
    case "Smile":
      return <Smile {...props} id={`${finalId}-smile`} />;
    case "Utensils":
      return <Utensils {...props} id={`${finalId}-utensils`} />;
    case "TrendingUp":
      return <TrendingUp {...props} id={`${finalId}-trendingup`} />;
    case "HelpCircle":
      return <HelpCircle {...props} id={`${finalId}-help`} />;
    case "CreditCard":
      return <CreditCard {...props} id={`${finalId}-credit`} />;
    case "Coins":
      return <Coins {...props} id={`${finalId}-coins`} />;
    default:
      return <HelpCircle {...props} id={`${finalId}-fallback`} />;
  }
}
