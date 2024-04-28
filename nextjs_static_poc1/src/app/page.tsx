'use client';
import { Link, Button } from "@nextui-org/react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        <div className="flex flex-col gap-5">
        <div>Azure Static Web App (SWA) / NextJS / React POC</div>
        <div>Routes:</div>

        <div className="flex">
          <div>Matt's Page Demo1: </div>
          <div><Button className="ml-2" href="/matt_page" color="primary" variant="faded" as={Link}>Enter</Button></div>
        </div>

        <div className="flex">
          <div>Jacob's Table 1:</div>
          <div><Button className="ml-2" href="/table_demo" color="primary" variant="faded" as={Link}>Enter</Button></div>
        </div>

        {/* <div>Eric's Playgroud:
        <Button className="ml-2" href="/" color="primary" variant="faded" as={Link}>Enter</Button>
        </div> */}

        </div>
      </div>
    </main>
  );
}