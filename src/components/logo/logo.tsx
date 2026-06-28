import Image from "next/image"
import Link from "next/link"

export const Logo = () => {
    return(
        <Link href={'/'}>
            <Image src="/logo.svg" alt="logo do site" width={116} height={32} style={{ height: 'auto' }}/>
        </Link>
    )
}