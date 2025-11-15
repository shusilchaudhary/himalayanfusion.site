import BlogPostCard from '../BlogPostCard';
import blogImage from '@assets/generated_images/Himalayan_spices_and_ingredients_467630f5.png';

export default function BlogPostCardExample() {
  return (
    <div className="max-w-2xl p-6 space-y-6">
      <BlogPostCard
        slug="art-of-himalayan-spices"
        title="The Art of Himalayan Spices: A Journey Through Flavor"
        excerpt="Discover the rich tapestry of spices that define Himalayan cuisine, from aromatic timur pepper to the warming embrace of methi seeds."
        category="Culinary Guide"
        author="Chef Rajesh Thapa"
        publishDate={new Date('2025-01-20')}
        readTime="8 min read"
        image={blogImage}
        featured={true}
      />
      
      <BlogPostCard
        slug="fusion-dining-experience"
        title="What Makes Fusion Dining Unique"
        excerpt="Explore how we blend traditional Nepali cooking techniques with contemporary culinary innovations."
        category="Restaurant Story"
        author="Maya Shrestha"
        publishDate={new Date('2025-01-18')}
        readTime="5 min read"
        image={blogImage}
      />
    </div>
  );
}
