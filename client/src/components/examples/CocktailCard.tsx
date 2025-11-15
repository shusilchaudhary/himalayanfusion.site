import CocktailCard from '../CocktailCard';
import cocktailImage from '@assets/generated_images/Signature_cocktail_photography_6a47482c.png';

export default function CocktailCardExample() {
  return (
    <div className="max-w-md p-6">
      <CocktailCard
        name="Everest Sunset"
        description="A mesmerizing blend of premium whiskey, saffron syrup, and Himalayan herbs, garnished with crystallized ginger"
        ingredients={['Single Malt Whiskey', 'Saffron Syrup', 'Fresh Lime', 'Himalayan Pink Salt', 'Ginger']}
        price="NPR 1,200"
        story="Inspired by the golden hour views from Everest Base Camp, this cocktail captures the warmth and majesty of the Himalayas in every sip."
        isSignature={true}
        image={cocktailImage}
      />
    </div>
  );
}
