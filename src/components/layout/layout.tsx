import { CallToAction } from "@/templates/landing-page/sections"
import { Footer } from "./footer"
import { Header } from "./header"

type LayoutProps = {
    children: React.ReactNode
}

export const Layout = ({ children }: LayoutProps) => {
    return(
        <div className={`relative flex flex-col min-h-screen bg-gray-700 font-sans`}>
            <Header />

            <main className="flex flex-col flex-1 mt-10 mb-12">
                {children}
            </main>

            <CallToAction />

            <Footer />
        </div>
    )
}