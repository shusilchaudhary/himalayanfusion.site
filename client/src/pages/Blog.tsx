import Hero from '@/components/Hero';
import BlogPostCard from '@/components/BlogPostCard';

import blogImage1 from '@assets/generated_images/Himalayan_spices_and_ingredients_467630f5.png';
import blogImage2 from '@assets/generated_images/Signature_dish_plating_58749fb9.png';
import blogImage3 from '@assets/generated_images/Kitchen_team_collaboration_841e77b2.png';
import blogImage4 from '@assets/generated_images/Signature_cocktail_photography_6a47482c.png';
import blogImage5 from '@assets/generated_images/Private_dining_room_eb7e4b31.png';

export default function Blog() {
  const blogPosts = [
    {
      slug: 'art-of-himalayan-spices',
      title: 'The Art of Himalayan Spices: A Journey Through Flavor',
      excerpt: 'Discover the rich tapestry of spices that define Himalayan cuisine, from aromatic timur pepper to the warming embrace of methi seeds. Learn how these ingredients create the complex flavor profiles our region is known for.',
      category: 'Culinary Guide',
      author: 'Chef Rajesh Thapa',
      publishDate: new Date('2025-01-20'),
      readTime: '8 min read',
      image: blogImage1,
      featured: true
    },
    {
      slug: 'fusion-dining-philosophy',
      title: 'Our Philosophy: Where Tradition Meets Innovation',
      excerpt: 'Explore how we blend traditional Nepali cooking techniques with contemporary culinary innovations to create dishes that honor our heritage while pushing boundaries.',
      category: 'Restaurant Story',
      author: 'Maya Shrestha',
      publishDate: new Date('2025-01-18'),
      readTime: '5 min read',
      image: blogImage2
    },
    {
      slug: 'behind-the-scenes-kitchen',
      title: 'Behind the Scenes: A Day in Our Kitchen',
      excerpt: 'Step into our kitchen and witness the dedication, precision, and passion that goes into preparing every dish. From early morning prep to the final garnish.',
      category: 'Behind the Scenes',
      author: 'Suman Karki',
      publishDate: new Date('2025-01-15'),
      readTime: '6 min read',
      image: blogImage3
    },
    {
      slug: 'craft-cocktail-secrets',
      title: 'Craft Cocktails: The Science and Art of Mixology',
      excerpt: 'Our head bartender reveals the secrets behind creating signature cocktails that incorporate Himalayan ingredients and premium spirits.',
      category: 'Bar & Drinks',
      author: 'Anita Gurung',
      publishDate: new Date('2025-01-12'),
      readTime: '7 min read',
      image: blogImage4
    },
    {
      slug: 'perfect-private-dining',
      title: 'Planning the Perfect Private Dining Experience',
      excerpt: 'Tips and insights for hosting memorable celebrations in our private dining room, from menu selection to ambiance customization.',
      category: 'Events & Celebrations',
      author: 'Prakash Rai',
      publishDate: new Date('2025-01-08'),
      readTime: '4 min read',
      image: blogImage5
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Hero
        image={blogImage1}
        title="Stories & Insights"
        subtitle="Our Blog"
        description="Culinary journeys, recipes, and the art of Himalayan fusion"
        height="min-h-[400px] sm:min-h-[500px] md:min-h-[600px] lg:min-h-[50vh]"
      />

      <section className="py-12 sm:py-14 md:py-18 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:gap-7 md:gap-8 mb-8 sm:mb-10 md:mb-12">
            <BlogPostCard {...blogPosts[0]} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
            {blogPosts.slice(1).map((post) => (
              <BlogPostCard key={post.slug} {...post} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
