"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Home() {
  const router = useRouter();

  return (
    <div className="w-screen h-screen bg-white px-3.5 pt-2.5">
      <div className="w-full flex flex-row justify-end-safe space-x-2.5">
        <div
          className="px-5 py-1.5 border-1 border-blue-500 text-blue-500 font-semibold rounded-lg hover:cursor-pointer"
          onClick={() => {
            router.push("/login");
          }}
        >
          로그인
        </div>
        {/* <div
          className="px-5 py-1.5 bg-blue-500 text-white font-semibold rounded-lg hover:cursor-pointer"
          onClick={() => {
            router.push("/register");
          }}
        >
          회원가입
        </div> */}
        <Link
          href={"/register"}
          className="px-5 py-1.5 bg-blue-500 text-white font-semibold rounded-lg hover:cursor-pointer"
        >
          회원가입
        </Link>
      </div>
      <div className="h-full flex justify-center items-center flex-col">
        <h1 className="text-9xl font-bold text-blue-500">Hello World!!!</h1>
        <p className="text-2xl font-medium text-black font-[noto-sans-kr]">
          This page is Portfolio Page
        </p>
      </div>
    </div>
  );
}
