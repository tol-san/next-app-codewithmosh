import AddToCart from "@/app/components/AddToCart";
import Link from "next/link";


export default function Home() {
    return (
        <>
            <h1>Hello World</h1>

            <Link className="link my-3" href="/users">Users</Link>
            <AddToCart/>
        </>
    );
}
