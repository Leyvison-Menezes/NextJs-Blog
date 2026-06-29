import { Metadata } from "next";
import { BlogList } from "@/templates/blog";
import { allPosts } from "content-collections";

export const metadata: Metadata = {
    title: 'Blog',
    description: 'Dicas e estratégias para impulsionar seu negócio',
    robots: 'index, follow',
    openGraph: {
        title: 'Blog',
        description: 'Dicas e estratégias para impulsionar seu negócio',
        url: 'https:// urldosite /og-image.jpg',
        siteName: 'Blog',
        locale: 'pt-BR',
        type: 'website',
        images: [
            {
                url: 'https:// urldosite /og-image.jpg',
                width: 800,
                height: 600,
                alt: 'Site.Set'
            }
        ]
    }
}

export default function BlogListPage(){
    const sortedPosts = allPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    return(
        <BlogList posts={ sortedPosts } />
    )
}