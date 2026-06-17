import AddToCart from "@/app/components/AddToCart";
import Link from "next/link";
import {auth} from "@/auth";


export default async function Home() {

    const session = await auth();
    return (
        <>
            <h1 className="font-semibold text-3xl mb-4">Hello {session?.user?.name ?? "Guest"}</h1>
            <Link className="link my-3" href="/users">Users</Link>
        </>
    );
}
