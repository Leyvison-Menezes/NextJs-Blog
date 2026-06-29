import { allPosts } from "content-collections"
import { PostPage } from "@/templates/blog"
import { notFound } from "next/navigation"

type BlogPostPageProps = {
    params: Promise<{
        slug: string
    }>
}

export const revalidate = 60 //ISR

export default async function BlogPostPage({ params }: BlogPostPageProps){
    const { slug } = await params
    const post = allPosts.find((post) => post.slug === slug)

    if(!post){
        notFound()
    }

    return(
        <PostPage post={post} />
    )
}

// Pré-renderiza no servidor as rotas dinâmicas
export async function generateStaticParams() {
  // Retorna um array de objetos, onde cada objeto representa os parâmetros da URL
  return allPosts.map((post) => ({
    slug: post.slug, 
  }))
}