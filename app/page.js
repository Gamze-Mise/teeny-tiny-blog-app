import BlogCard from './components/BlogCard';
import styles from './styles.module.css';

async function getBlogs() {
  const response = await fetch('https://dummyjson.com/posts?limit=10', {
    cache: 'no-store'
  });
  const data = await response.json();
  return data.posts;
}

export default async function Home() {
  const blogs = await getBlogs();

  return (
    <div className={styles.blogsContainer}>
      {blogs.map((blog) => (
        <BlogCard key={blog.id} {...blog} />
      ))}
    </div>
  );
}
