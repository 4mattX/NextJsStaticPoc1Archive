'use client';
import { Link, Button } from "@nextui-org/react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        <div className="flex flex-col gap-5">
        <div>Azure Static Web App (SWA) / NextJS / React POC</div>
        <div>Routes:</div>

        <div className="grid grid-cols-[max-content,auto] gap-2 items-center">
          <div>Matt&apos;s Page Demo1:</div>
          <div><Button href="/matt_page" color="secondary" variant="faded" as={Link}>Enter</Button></div>
          <div>Jacob&apos;s Table Editor 1:</div>
          <div><Button href="/table_demo" color="secondary" variant="faded" as={Link}>Enter</Button></div>
          <div>Eric&apos;s Dbx Table 1:</div>
          <div><Button href="/dbx/view_demo" color="secondary" variant="faded" as={Link}>Enter</Button></div>
          <div>Jacob&apos;s Dbx Table 1:</div>
          <div><Button href="/dbx_jacob/view_demo" color="secondary" variant="faded" as={Link}>Enter</Button></div>
          <div>Jacob&apos;s Dbx Table 2 (Large dataset with pages):</div>
          <div><Button href="/dbx_jacob_paged/view_demo" color="secondary" variant="faded" as={Link}>Enter</Button></div>
        </div>
        </div>
      </div>
    </main>
  );
}