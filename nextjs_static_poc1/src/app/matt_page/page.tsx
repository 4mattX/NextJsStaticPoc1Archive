// pages/index.tsx

import Image from "next/image";
import { Button } from "@nextui-org/button";
import CustomCard from "../../../components/card";
import CardContainer from "../../../components/card_container";
import GradientBackground from "../../../components/background";

export default function Home() {
  const source_data_management_data = [
    { name: "Record Type Editor", content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia", footer: "" },
    { name: "Column Editor", content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia", footer: "" },
    { name: "Key/Key Column Editor", content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia", footer: "" }
  ];

  const master_data_management_data = [
    { name: "MDM Object Editorr", content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia", footer: "" },
    { name: "MDM Object Column Editor", content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia", footer: "" },
    { name: "DL Object Editor", content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia", footer: "" },
    { name: "DL Object Column Editor", content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia", footer: "" },
    { name: "DL Object Key Editor", content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia", footer: "" }
  ];

  const data_velocity_controller = [
    { name: "Record Type Controller", content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia", footer: "" }
  ];

  return (
    <GradientBackground>
      <main className="p-24">
        <div className="flex flex-col items-center w-full">
          <h1 className="text-center text-6xl text-white mb-12">Data Command</h1>
          <div className="flex justify-evenly items-start w-full h-screen pt-48">
            <div className="flex-1 text-center">
              <h2>Source Data Management</h2>
              <br />
              <CardContainer cards={source_data_management_data} />
            </div>
            <div className="flex-1 text-center">
              <h2>Master Data Management</h2>
              <br />
              <CardContainer cards={master_data_management_data} />
            </div>
            <div className="flex-1 text-center">
              <h2>Data Velocity Controller</h2>
              <br />
              <CardContainer cards={data_velocity_controller} />
            </div>
          </div>
        </div>
      </main>
    </GradientBackground>
  );
}
