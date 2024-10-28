'use client';
import { Link, Button } from "@nextui-org/react";

// pages/index.tsx

import Image from "next/image";
import CustomCard from "../../components/card";
import CardContainer from "../../components/card_container";
import GradientBackground from "../../components/background";

export default function Home() {
  return (
    <GradientBackground>
      <main className="p-24">
        <div className="flex flex-col items-center w-full">
          <h1 className="text-center text-6xl text-white mb-12">C Level Website</h1>
        </div>
      </main>
    </GradientBackground>
  );
}