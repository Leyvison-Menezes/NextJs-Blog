import { PostPage as Post, type PostPageProps } from "@/templates/blog"
import { allPosts } from "content-collections"
import { GetStaticPaths, GetStaticProps } from "next"
import { notFound } from "next/navigation"

export default function PostPage({ post }: PostPageProps) {
  return <Post post={post}/>
}

export const getStaticPaths = (async () => {
  const sortedPosts = allPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  const recentPosts = sortedPosts.slice(0, 5)
  const paths = recentPosts.map((post) => ({
    params: { slug: post.slug }
  }))

  return{
    paths,
    fallback: 'blocking'
  }
  
}) satisfies GetStaticPaths

export const getStaticProps = (async(context) => {
  const { slug } = context.params as { slug: string }
  const post = allPosts.find((post) => post.slug === slug)

  if(!post){
    return {
      notFound: true
    }
  }

  const serializedPost = {
    ...post,
    date: post.date.toISOString(),
  }

  return{
    props:{
      post: serializedPost
    }
  }
}) satisfies GetStaticProps
