import MenuItem from '../MenuItem';
import dishImage from '@assets/generated_images/Signature_dish_plating_58749fb9.png';

export default function MenuItemExample() {
  return (
    <div className="max-w-md p-6">
      <MenuItem
        name="Himalayan Momo Platter"
        description="Handcrafted dumplings filled with spiced chicken, served with three signature chutneys: tomato-sesame, cilantro-mint, and fiery chili oil"
        price="NPR 850"
        category="Appetizer"
        isVegetarian={false}
        isSpicy={true}
        image={dishImage}
      />
    </div>
  );
}
