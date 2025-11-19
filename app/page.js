import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className=" min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
     <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Welcome to next js</h1><br></br>
        <Link href="/about">
        <button className='bg-blue-500 text-white px-4 py-2 rounded-md mt-4'>Go to About Page</button>
        </Link>
    </div>
  );
}
