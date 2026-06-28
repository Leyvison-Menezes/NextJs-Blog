import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import { Post } from "content-collections";
import Image from "next/image";
import { Avatar } from "@/components/avatar";
import { Markdown } from "@/components/markdown";

export type PostPageProps = {
  post: SerializedPost
}

export type SerializedPost = Omit<Post, "date"> & {
  date: string;
};

export const PostPage = ({ post }: PostPageProps) => {

  if (!post) {
    return null; 
  }

  return (
    <main className="mt-32 text-gray-100">
      <div className="container space-y-12 px-4 md:px-8">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild className="text-action-sm">
                <Link href={"/blog"}>Blog</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <span className="text-blue-200 text-action-sm">
                {post.title}
              </span>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6 lg:gap-12">
          <article className="bg-gray-600 rounded-lg overflow-hidden border border-gray-400">
            <figure className="relative aspect-video w-full overflow-hidden rounded-lg">
              <Image
                src={post.image}
                alt={post.title} 
                fill
                className="object-cover"
              />
            </figure>

            <header className="p-4 md:p-6 lg:p-12 pb-0 mt-4 md:mt-8">
              <h1 className="mb-8 text-balance text-heading-lg md:text-heading-xl lg:text-heading-xl">
                {post.title}
              </h1>

              <Avatar.Container>
                <Avatar.Image src={post.author.avatar} alt={post.title} />
                <Avatar.Content>
                  <Avatar.Title> {post.author.name} </Avatar.Title>
                  <Avatar.Description>
                    Publicado em{" "}
                    <time dateTime={post.date}>
                      {" "}
                      {new Date(post.date).toLocaleDateString("pt-BR")}{" "}
                    </time>
                  </Avatar.Description>
                </Avatar.Content>
              </Avatar.Container>
            </header>

            <div className="max-w-none px-4 md:px-6 lg:px-12">
              <Markdown content={post.content}></Markdown>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
};