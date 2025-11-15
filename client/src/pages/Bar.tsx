import { useState } from 'react';
import Hero from '@/components/Hero';
import CocktailCard from '@/components/CocktailCard';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

import barImage from '@assets/generated_images/Premium_bar_interior_ffd93c3b.png';
import cocktailImage from '@assets/generated_images/Signature_cocktail_photography_6a47482c.png';

export default function Bar() {
  const [activeTab, setActiveTab] = useState('cocktails');

  const cocktails = [
    {
      name: "Everest Sunset",
      description: "A mesmerizing blend of premium whiskey, saffron syrup, and Himalayan herbs, garnished with crystallized ginger",
      ingredients: ["Single Malt Whiskey", "Saffron Syrup", "Fresh Lime", "Himalayan Pink Salt", "Ginger"],
      price: "NPR 1,200",
      story: "Inspired by the golden hour views from Everest Base Camp, this cocktail captures the warmth and majesty of the Himalayas in every sip.",
      isSignature: true,
      image: cocktailImage
    },
    {
      name: "Rhododendron Bliss",
      description: "Vodka infused with Nepal's national flower, elderflower liqueur, fresh lemon, and sparkling wine",
      ingredients: ["Rhododendron-infused Vodka", "Elderflower Liqueur", "Lemon", "Prosecco"],
      price: "NPR 950",
      story: "Celebrating Nepal's vibrant rhododendron forests, this floral cocktail is perfect for spring celebrations.",
      isSignature: true,
      image: cocktailImage
    },
    {
      name: "Sherpa's Mojito",
      description: "Traditional mojito elevated with Himalayan mint, fresh lychee, and a hint of cardamom",
      ingredients: ["White Rum", "Himalayan Mint", "Lychee", "Lime", "Cardamom", "Soda"],
      price: "NPR 850",
      image: cocktailImage
    },
    {
      name: "Yak Butter Old Fashioned",
      description: "A bold twist on the classic with bourbon, house-made yak butter wash, and aromatic bitters",
      ingredients: ["Bourbon", "Demerara Syrup", "Angostura Bitters", "Orange Peel"],
      price: "NPR 1,100",
      isSignature: true
    },
    {
      name: "Himalayan Spice Margarita",
      description: "Tequila meets Timur pepper, fresh lime, and agave, rim coated with Himalayan salt and chili",
      ingredients: ["Tequila Reposado", "Timur Pepper", "Lime", "Agave", "Chili Salt"],
      price: "NPR 900",
      image: cocktailImage
    },
  ];

  const whiskey = [
    { name: "Johnnie Walker Blue Label", description: "Premium Scotch blend with complex flavors", price: "NPR 2,500/glass" },
    { name: "Glenfiddich 18 Year", description: "Rich and elegant single malt", price: "NPR 1,800/glass" },
    { name: "Macallan 12 Year", description: "Smooth and sophisticated Highland whisky", price: "NPR 1,600/glass" },
    { name: "Jack Daniel's Single Barrel", description: "Bold Tennessee whiskey", price: "NPR 1,200/glass" },
    { name: "Yamazaki 12 Year", description: "Japanese single malt with delicate notes", price: "NPR 2,200/glass" },
  ];

  const wine = [
    { name: "Château Margaux", description: "French Bordeaux red, full-bodied", price: "NPR 15,000/bottle" },
    { name: "Cloudy Bay Sauvignon Blanc", description: "New Zealand white, crisp and fresh", price: "NPR 6,500/bottle" },
    { name: "Moët & Chandon Champagne", description: "Classic French sparkling wine", price: "NPR 8,500/bottle" },
    { name: "Barolo Riserva", description: "Italian red, elegant and aged", price: "NPR 7,800/bottle" },
    { name: "Riesling Spätlese", description: "German white, sweet and aromatic", price: "NPR 5,200/bottle" },
  ];

  const sections = [
    { id: 'cocktails', label: 'Signature Cocktails', items: cocktails, type: 'cocktail' },
    { id: 'whiskey', label: 'Whiskey Selection', items: whiskey, type: 'simple' },
    { id: 'wine', label: 'Wine Collection', items: wine, type: 'simple' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Hero
        image={barImage}
        title="Bar & Lounge"
        subtitle="Craft Cocktails"
        description="Premium spirits and innovative drinks inspired by the Himalayas"
        height="min-h-[400px] sm:min-h-[500px] md:min-h-[600px] lg:min-h-[50vh]"
      />

      <section className="py-12 sm:py-14 md:py-18 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-12" data-testid="bar-tabs">
              {sections.map((section) => (
                <TabsTrigger 
                  key={section.id} 
                  value={section.id}
                  data-testid={`tab-${section.id}`}
                >
                  {section.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {sections.map((section) => (
              <TabsContent key={section.id} value={section.id} className="mt-0">
                {section.type === 'cocktail' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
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
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                    {section.items.map((item: any, index) => (
                      <div 
                        key={index}
                        className="p-6 bg-card rounded-lg border border-border hover-elevate"
                      >
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <h3 className="text-xl font-serif font-semibold text-foreground mb-2">
                              {item.name}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {item.description}
                            </p>
                          </div>
                          <span className="text-lg font-semibold text-primary whitespace-nowrap">
                            {item.price}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
    </div>
  );
}
