import Gallery from '../Gallery';
import img1 from '@assets/generated_images/Signature_dish_plating_58749fb9.png';
import img2 from '@assets/generated_images/Appetizer_platter_menu_56413eea.png';
import img3 from '@assets/generated_images/Signature_cocktail_photography_6a47482c.png';
import img4 from '@assets/generated_images/Restaurant_interior_hero_image_a6f83936.png';
import img5 from '@assets/generated_images/Premium_bar_interior_ffd93c3b.png';
import img6 from '@assets/generated_images/Fusion_dessert_presentation_d266e284.png';

export default function GalleryExample() {
  const images = [
    { src: img1, alt: 'Signature dish', category: 'Food' },
    { src: img2, alt: 'Appetizers', category: 'Food' },
    { src: img3, alt: 'Cocktails', category: 'Drinks' },
    { src: img4, alt: 'Restaurant interior', category: 'Interior' },
    { src: img5, alt: 'Bar area', category: 'Interior' },
    { src: img6, alt: 'Dessert', category: 'Food' },
  ];

  return (
    <div className="p-6">
      <Gallery images={images} columns={3} />
    </div>
  );
}
