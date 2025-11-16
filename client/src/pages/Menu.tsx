import { useState } from 'react';
import Hero from '@/components/Hero';
import MenuItem from '@/components/MenuItem';
import CocktailCard from '@/components/CocktailCard';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

import menuImage from '@assets/generated_images/Signature_dish_plating_58749fb9.png';
import appetizerImage from '@assets/generated_images/Appetizer_platter_menu_56413eea.png';
import dessertImage from '@assets/generated_images/Fusion_dessert_presentation_d266e284.png';
import cocktailImage from '@assets/generated_images/Signature_cocktail_photography_6a47482c.png';
import tandooriStarterImage from '@assets/generated_images/Tandoori_chicken_starter_portion_7b9c7410.png';
import nuggetsImage from '@assets/generated_images/Crispy_chicken_nuggets_df6680a8.png';
import wingsImage from '@assets/generated_images/Wings_and_fries_combo_b54f4d3b.png';
import biryaniImage from '@assets/generated_images/Chicken_biryani_rice_dish_59b89784.png';
import pizzaHawaiiImage from '@assets/generated_images/Hawaiian_pizza_with_pineapple_bea9ab5c.png';
import prawnBhunnaImage from '@assets/generated_images/Prawn_bhunna_curry_1336e53e.png';
import kungPaoImage from '@assets/generated_images/Kung_Pao_chicken_6fc029c2.png';
import tandooriMainImage from '@assets/generated_images/Full_tandoori_chicken_main_ff735664.png';
import babyPizzaImage from '@assets/generated_images/Baby_pizza_for_kids_a7e365b6.png';
import kidsNuggetsImage from '@assets/generated_images/Kids_chicken_nuggets_f907e327.png';
import friesImage from '@assets/generated_images/Golden_French_fries_4923de9a.png';
import pakoraImage from '@assets/generated_images/Vegetable_pakora_with_chutneys_572ffaf7.png';
import sherpaSoupImage from '@assets/generated_images/Sherpa_noodle_soup_0da0c996.png';
import paneerTikkaImage from '@assets/generated_images/Paneer_tikka_platter_eb9779aa.png';
import dalBhatImage from '@assets/generated_images/Dal_Bhat_thali_meal_e37cf0c0.png';
import yakBurgerImage from '@assets/generated_images/Yak_burger_with_fries_4b4cdaff.png';
import thakaliThaliImage from '@assets/generated_images/Vegetable_Thakali_thali_c558bc72.png';
import butterChickenImage from '@assets/generated_images/Butter_chicken_masala_9a035198.png';
import grilledTroutImage from '@assets/generated_images/Grilled_Himalayan_trout_3b651ed6.png';
import miniMomosImage from '@assets/generated_images/Mini_chicken_momos_f403ef82.png';
import naanPizzaImage from '@assets/generated_images/Butter_naan_pizza_784b5fc0.png';
import mildCurryImage from '@assets/generated_images/Mild_chicken_curry_rice_84def02c.png';
import lassiImage from '@assets/generated_images/Sweet_lassi_drink_0cd463a6.png';
import jujuDhauImage from '@assets/generated_images/Juju_Dhau_cheesecake_fusion_30f5b869.png';
import chocolateLavaImage from '@assets/generated_images/Chocolate_lava_cake_d62a45d3.png';
import selRotiImage from '@assets/generated_images/Sel_Roti_ice_cream_4e64af42.png';
import longIslandImage from '@assets/generated_images/Long_Island_Iced_Tea_50552774.png';
import mojitoImage from '@assets/generated_images/Classic_Mojito_cocktail_ba3811ec.png';
import margaritaImage from '@assets/generated_images/Margarita_with_salt_rim_193ea1ac.png';
import cosmopolitanImage from '@assets/generated_images/Cosmopolitan_cocktail_0a77c562.png';
import pinaColadaImage from '@assets/generated_images/Pina_Colada_tropical_drink_80acbe7e.png';
import drinksBarImage from '@assets/generated_images/Luxury_bar_cocktails_scene_706f20d6.png';
import everestSunsetImage from '@assets/generated_images/Everest_Sunset_whiskey_cocktail_3dd37e3f.png';
import rhododendronBlissImage from '@assets/generated_images/Rhododendron_Bliss_floral_cocktail_0055a249.png';
import sherpaMojitoImage from '@assets/generated_images/Sherpa\'s_Mojito_with_lychee_4b3626fc.png';
import yakButterOldFashionedImage from '@assets/generated_images/Yak_Butter_Old_Fashioned_618d89bc.png';
import himalayanSpiceMargaritaImage from '@assets/generated_images/Himalayan_Spice_Margarita_2b6dc738.png';

export default function Menu() {
  const [activeTab, setActiveTab] = useState('starters');

  const starters = [
    {
      name: "Himalayan Momo Platter",
      description: "Handcrafted dumplings filled with spiced chicken, served with three signature chutneys: tomato-sesame, cilantro-mint, and fiery chili oil",
      price: "NPR 850",
      isSpicy: true,
      image: appetizerImage
    },
    {
      name: "Crispy Vegetable Pakora",
      description: "Golden-fried fritters of seasonal vegetables in chickpea batter, served with tamarind and mint chutneys",
      price: "NPR 550",
      isVegetarian: true,
      image: pakoraImage
    },
    {
      name: "Sherpa Soup",
      description: "Hearty traditional soup with hand-pulled noodles, vegetables, and your choice of chicken or tofu in aromatic broth",
      price: "NPR 650",
      isVegetarian: false,
      image: sherpaSoupImage
    },
    {
      name: "Spiced Paneer Tikka",
      description: "Cottage cheese marinated in yogurt and spices, grilled to perfection with bell peppers and onions",
      price: "NPR 750",
      isVegetarian: true,
      isSpicy: true,
      image: paneerTikkaImage
    },
    {
      name: "Chicken Tandoori (Starter Portion)",
      description: "Tender chicken marinated in tandoori spices and grilled to a smoky perfection",
      price: "NPR 480",
      isSpicy: true,
      image: tandooriStarterImage
    },
    {
      name: "Crispy Chicken Nuggets",
      description: "Golden, crunchy chicken bites seasoned with Himalayan herbs",
      price: "NPR 350",
      image: nuggetsImage
    },
    {
      name: "Wings & Fries",
      description: "Spicy wings paired with crispy fries and house fusion dip",
      price: "NPR 520",
      isSpicy: true,
      image: wingsImage
    },
  ];

  const mains = [
    {
      name: "Everest Tandoori",
      description: "Succulent lamb marinated in yogurt and Himalayan spices, slow-cooked in our traditional clay oven, served with mint raita and naan",
      price: "NPR 1,650",
      image: menuImage,
      isSpicy: true
    },
    {
      name: "Dal Bhat Power",
      description: "Traditional Nepali staple: lentil soup, steamed rice, seasonal vegetables, pickle, and your choice of chicken or fish curry",
      price: "NPR 950",
      image: dalBhatImage
    },
    {
      name: "Fusion Yak Burger",
      description: "Premium yak meat patty with caramelized onions, aged cheddar, and chili aioli on artisan bun, served with herb fries",
      price: "NPR 1,250",
      isSpicy: true,
      image: yakBurgerImage
    },
    {
      name: "Vegetable Thakali Thali",
      description: "Complete vegetarian feast with rice, dal, mixed vegetables, pickles, papad, and dessert—a celebration of Thakali cuisine",
      price: "NPR 850",
      isVegetarian: true,
      image: thakaliThaliImage
    },
    {
      name: "Butter Chicken Masala",
      description: "Tender chicken simmered in rich tomato-cream sauce with aromatic spices, served with garlic naan and fragrant basmati",
      price: "NPR 1,150",
      image: butterChickenImage
    },
    {
      name: "Grilled Trout Himalayan Style",
      description: "Fresh mountain trout marinated with lemon, herbs, and spices, grilled and served with steamed vegetables and lemon butter",
      price: "NPR 1,450",
      image: grilledTroutImage
    },
    {
      name: "Biryani",
      description: "Fragrant basmati rice cooked with slow-marinated chicken and saffron",
      price: "NPR 850",
      image: biryaniImage
    },
    {
      name: "Pizza Hawaii",
      description: "Wood-fired pizza topped with pineapple, chicken ham, cheese, and herbs",
      price: "NPR 980",
      image: pizzaHawaiiImage
    },
    {
      name: "Prawn Bhunna",
      description: "Prawns simmered in a rich Himalayan-style masala with bold flavors",
      price: "NPR 1,150",
      isSpicy: true,
      image: prawnBhunnaImage
    },
    {
      name: "Kung Pao Chicken",
      description: "Stir-fried chicken with peanuts, chili, and a sweet-spicy glaze",
      price: "NPR 890",
      isSpicy: true,
      image: kungPaoImage
    },
    {
      name: "Chicken Tandoori (Main Portion)",
      description: "Full-portion tandoori chicken marinated overnight for deep flavor",
      price: "NPR 850",
      isSpicy: true,
      image: tandooriMainImage
    },
  ];

  const desserts = [
    {
      name: "Saffron Kheer",
      description: "Creamy rice pudding infused with cardamom and saffron, topped with pistachios, almonds, and edible gold leaf",
      price: "NPR 550",
      isVegetarian: true,
      image: dessertImage
    },
    {
      name: "Juju Dhau Cheesecake",
      description: "Fusion dessert combining traditional Nepali yogurt with New York-style cheesecake, berry compote, and graham crust",
      price: "NPR 650",
      isVegetarian: true,
      image: jujuDhauImage
    },
    {
      name: "Himalayan Chocolate Lava",
      description: "Warm chocolate cake with molten center, served with vanilla ice cream and dark chocolate sauce",
      price: "NPR 600",
      isVegetarian: true,
      image: chocolateLavaImage
    },
    {
      name: "Sel Roti Ice Cream",
      description: "Traditional rice flour donuts served warm with house-made cardamom ice cream and honey drizzle",
      price: "NPR 500",
      isVegetarian: true,
      image: selRotiImage
    },
  ];

  const kids = [
    {
      name: "Mini Chicken Momos",
      description: "Kid-sized portions of our famous chicken dumplings with mild tomato chutney",
      price: "NPR 450",
      image: miniMomosImage
    },
    {
      name: "Butter Naan Pizza",
      description: "Crispy naan bread topped with tomato sauce, mozzarella, and your choice of vegetables or chicken",
      price: "NPR 550",
      image: naanPizzaImage
    },
    {
      name: "Mild Chicken Curry & Rice",
      description: "Tender chicken in a creamy, non-spicy tomato sauce served with steamed rice",
      price: "NPR 650",
      image: mildCurryImage
    },
    {
      name: "Sweet Lassi",
      description: "Refreshing yogurt drink sweetened with honey and a touch of cardamom",
      price: "NPR 300",
      isVegetarian: true,
      image: lassiImage
    },
    {
      name: "Baby Pizza",
      description: "Mini cheese pizza with soft crust and kid-friendly toppings",
      price: "NPR 380",
      image: babyPizzaImage
    },
    {
      name: "Nuggets (Kid Portion)",
      description: "Small, mild-seasoned nuggets perfect for kids",
      price: "NPR 250",
      image: kidsNuggetsImage
    },
    {
      name: "Fries",
      description: "Lightly salted golden fries ideal for little diners",
      price: "NPR 180",
      image: friesImage
    },
  ];

  const drinks = [
    {
      name: "Everest Sunset",
      description: "A mesmerizing blend of premium whiskey, saffron syrup, and Himalayan herbs, garnished with crystallized ginger",
      ingredients: ["Single Malt Whiskey", "Saffron Syrup", "Fresh Lime", "Himalayan Pink Salt", "Ginger"],
      price: "NPR 1,200",
      story: "Inspired by the golden hour views from Everest Base Camp, this cocktail captures the warmth and majesty of the Himalayas in every sip.",
      isSignature: true,
      image: everestSunsetImage
    },
    {
      name: "Rhododendron Bliss",
      description: "Vodka infused with Nepal's national flower, elderflower liqueur, fresh lemon, and sparkling wine",
      ingredients: ["Rhododendron-infused Vodka", "Elderflower Liqueur", "Lemon", "Prosecco"],
      price: "NPR 950",
      story: "Celebrating Nepal's vibrant rhododendron forests, this floral cocktail is perfect for spring celebrations.",
      isSignature: true,
      image: rhododendronBlissImage
    },
    {
      name: "Sherpa's Mojito",
      description: "Traditional mojito elevated with Himalayan mint, fresh lychee, and a hint of cardamom",
      ingredients: ["White Rum", "Himalayan Mint", "Lychee", "Lime", "Cardamom", "Soda"],
      price: "NPR 850",
      image: sherpaMojitoImage
    },
    {
      name: "Yak Butter Old Fashioned",
      description: "A bold twist on the classic with bourbon, house-made yak butter wash, and aromatic bitters",
      ingredients: ["Bourbon", "Demerara Syrup", "Angostura Bitters", "Orange Peel"],
      price: "NPR 1,100",
      isSignature: true,
      image: yakButterOldFashionedImage
    },
    {
      name: "Himalayan Spice Margarita",
      description: "Tequila meets Timur pepper, fresh lime, and agave, rim coated with Himalayan salt and chili",
      ingredients: ["Tequila Reposado", "Timur Pepper", "Lime", "Agave", "Chili Salt"],
      price: "NPR 900",
      image: himalayanSpiceMargaritaImage
    },
    {
      name: "Long Island Iced Tea",
      description: "A bold and balanced blend of vodka, rum, gin, tequila, and triple sec with a splash of cola for a smooth finish",
      ingredients: ["Vodka", "White Rum", "Gin", "Tequila", "Triple Sec", "Cola", "Lemon"],
      price: "NPR 950",
      image: longIslandImage
    },
    {
      name: "Classic Mojito",
      description: "Refreshing Cuban favorite with white rum, fresh mint, lime juice, sugar, and sparkling soda water",
      ingredients: ["White Rum", "Fresh Mint", "Lime Juice", "Sugar", "Soda Water"],
      price: "NPR 750",
      image: mojitoImage
    },
    {
      name: "Margarita",
      description: "Vibrant tequila cocktail with fresh lime juice and triple sec, served with a classic salted rim",
      ingredients: ["Tequila", "Triple Sec", "Fresh Lime Juice", "Salt Rim"],
      price: "NPR 800",
      image: margaritaImage
    },
    {
      name: "Cosmopolitan",
      description: "Sophisticated blend of vodka, cranberry juice, cointreau, and fresh lime, served in a chilled martini glass",
      ingredients: ["Vodka", "Cranberry Juice", "Cointreau", "Fresh Lime", "Orange Twist"],
      price: "NPR 850",
      image: cosmopolitanImage
    },
    {
      name: "Piña Colada",
      description: "Tropical paradise in a glass with smooth rum, creamy coconut, and sweet pineapple, blended to perfection",
      ingredients: ["White Rum", "Coconut Cream", "Pineapple Juice", "Pineapple Garnish"],
      price: "NPR 900",
      image: pinaColadaImage
    },
  ];

  const menuSections = [
    { id: 'starters', label: 'Starters', items: starters, type: 'food' },
    { id: 'mains', label: 'Main Courses', items: mains, type: 'food' },
    { id: 'desserts', label: 'Desserts', items: desserts, type: 'food' },
    { id: 'drinks', label: 'Drinks', items: drinks, type: 'drinks' },
    { id: 'kids', label: 'Kids Menu', items: kids, type: 'food' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Hero
        image={menuImage}
        title="Our Menu"
        subtitle="Culinary Excellence"
        description="A fusion of traditional Himalayan flavors and contemporary culinary artistry"
        height="min-h-[400px] sm:min-h-[500px] md:min-h-[600px] lg:min-h-[50vh]"
      />

      <section className="py-12 sm:py-14 md:py-18 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6 sm:mb-8 md:mb-10 bg-card border border-border p-3 sm:p-3 md:p-4 lg:p-5 min-h-[55px] sm:min-h-[60px] md:min-h-[70px] lg:min-h-[75px]" data-testid="menu-tabs-primary">
              {menuSections.slice(0, 3).map((section) => (
                <TabsTrigger 
                  key={section.id} 
                  value={section.id}
                  data-testid={`tab-${section.id}`}
                  className="data-[state=active]:bg-[#F6F1E7] data-[state=active]:text-[#D4A449] data-[state=inactive]:text-[#232A34] text-sm sm:text-base md:text-lg font-medium transition-all"
                >
                  {section.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsList className="grid w-full grid-cols-2 mb-10 sm:mb-12 md:mb-16 lg:mb-20 bg-card border border-border p-3 sm:p-3 md:p-4 lg:p-5 min-h-[55px] sm:min-h-[60px] md:min-h-[70px] lg:min-h-[75px]" data-testid="menu-tabs-secondary">
              {menuSections.slice(3, 5).map((section) => (
                <TabsTrigger 
                  key={section.id} 
                  value={section.id}
                  data-testid={`tab-${section.id}`}
                  className="data-[state=active]:bg-[#F6F1E7] data-[state=active]:text-[#D4A449] data-[state=inactive]:text-[#232A34] text-sm sm:text-base md:text-lg font-medium transition-all"
                >
                  {section.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {menuSections.map((section) => (
              <TabsContent key={section.id} value={section.id} className="mt-0">
                <div className="bg-card rounded-lg border border-border p-8 sm:p-10 md:p-12 lg:p-16 shadow-sm">
                  {section.type === 'drinks' ? (
                    <>
                      <div className="mb-8 sm:mb-10 md:mb-12 rounded-lg overflow-hidden">
                        <img 
                          src={drinksBarImage} 
                          alt="Luxury Bar & Cocktails at Himalayan Fusion"
                          className="w-full h-48 sm:h-56 md:h-64 lg:h-80 object-cover"
                        />
                      </div>
                      <div className="mb-6 sm:mb-8 text-center">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-foreground mb-3 sm:mb-4">
                          Premium Cocktails & Beverages
                        </h2>
                        <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
                          Experience our expertly crafted cocktails, blending traditional Himalayan flavors with classic mixology
                        </p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-7 md:gap-8 lg:gap-10">
                        {section.items.map((item: any, index) => (
                          <CocktailCard
                            key={index}
                            name={item.name}
                            description={item.description}
                            ingredients={item.ingredients}
                            price={item.price}
                            story={item.story}
                            isSignature={item.isSignature}
                            image={item.image}
                          />
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-7 md:gap-8 lg:gap-10">
                      {section.items.map((item: any, index) => (
                        <MenuItem
                          key={index}
                          name={item.name}
                          description={item.description}
                          price={item.price}
                          category={section.label}
                          isVegetarian={item.isVegetarian}
                          isSpicy={item.isSpicy}
                          image={item.image}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </TabsContent>
            ))}
          </Tabs>

          <div className="mt-8 sm:mt-10 md:mt-12 p-4 sm:p-5 md:p-6 bg-card rounded-lg border border-border">
            <p className="text-xs sm:text-sm text-muted-foreground text-center leading-relaxed">
              <strong className="text-foreground">Dietary Information:</strong> Please inform your server of any allergies or dietary restrictions. 
              All prices are in Nepali Rupees and subject to applicable taxes.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
