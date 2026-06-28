import { BlogList, type BlogListProps } from "@/templates/blog";
import { allPosts } from "content-collections";
import { GetStaticProps } from "next";


export default function BlogPage({ posts }: BlogListProps) {
  return (
    <BlogList posts={posts} />
  );
}

export const getStaticProps = (async () => {
  const sortedPosts = allPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const serializedPosts = sortedPosts.map((post) => ({
    ...post,
    date: post.date.toISOString(), 
  }));

  return {
    props: {
      posts: serializedPosts
    }
  }
}) satisfies GetStaticProps<BlogListProps>