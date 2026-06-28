import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

type MarkdownProps = {
    content: string
}

export const Markdown = ({ content }: MarkdownProps) => {
    return(
        <ReactMarkdown remarkPlugins={[remarkGfm]} 
        components={{
            h1: ({ children }) => (
                <h1 className="mb-4 text-gray-100 text-heading-md md:text-heading-xl"> { children } </h1>
            ),
            h2: ({ children }) => (
                <h2 className="mb-4 mt-2 text-heading-sm md:text-heading-lg"> { children } </h2>
            ),
            strong: ({ children }) => (
                <strong className="font-inter font-extrabold text-gray-100 text-heading-sm md:text-heading-xs"> { children } </strong>
            ),
            a: ({ href, children }) => (
                <a href={href} className="font-inter text-blue-200 hover:underline"> { children } </a>
            ),
            p: ({ children }) => (
                <p className="mb-6 leading-relaxed font-inter text-gray-200">{ children }</p>
            )
        }}>
            {content}
        </ReactMarkdown>
    )
}