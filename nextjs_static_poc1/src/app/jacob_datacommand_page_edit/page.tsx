// pages/index.tsx
"use client"

import {useState} from "react"
import { Button } from "@nextui-org/button";
import {Navbar, NavbarBrand, NavbarContent, NavbarItem, Tabs, Tab, Chip, Input, Switch, Spinner} from "@nextui-org/react";
import useSWR from 'swr';
// import CustomCard from "../../../components/card";
// import CardContainer from "../../../components/card_container";
// import GradientBackground from "../../../components/background";

import {Card, CardHeader, CardBody, CardFooter, Divider, Link, Image, Progress, Select, SelectItem} from "@nextui-org/react";

import {Dropdown, DropdownTrigger, DropdownMenu, DropdownItem} from "@nextui-org/react";


interface SystemInfo {
  logoURL: string;
  displayName: string; 
  systemRegistryId: number;
}

interface ModeRecordInfo {
  tableName: string;
  loadType: string;
  interval: number;
  enabled: boolean;
}

interface ModeInfo {
  modeName: string;
  isRunning: boolean;
  records: [ ModeRecordInfo ];
}

interface GetRecordTypes {
  (input: string) : Promise<any>
}

const getRecordTypes: GetRecordTypes = async (input: string) => {
  //pageIndex: pagination.pageIndex, pageSize: pagination.pageSize

  const response = await fetch(input, 
      {method: "POST"}
  );

  console.log("DB RESPONSE:");

  const respJSON = await response.json();

  console.log(respJSON);

  return Promise.resolve(respJSON);
}

const SystemsList: { [systemInternalName: string]: SystemInfo; } = {
  "Apprise": { logoURL: "https://elogic.co/wp-content/uploads/2021/04/apprise-erp.png", displayName: "Apprise", systemRegistryId:3 },
  "Dataverse": { logoURL: "https://i0.wp.com/hatfullofdata.blog/wp-content/uploads/2021/04/Dataverse_1600x1600.png?fit=680%2C680&ssl=1", displayName: "Microsoft Dataverse", systemRegistryId:6 },
  "Netsuite": { logoURL: "https://thecraftportal.com/wp-content/uploads/2022/11/Oracle_NetSuite_logo.png", displayName: "Netsuite", systemRegistryId:1 },
  "SalesForecasting": { logoURL: "https://23538164.fs1.hubspotusercontent-na1.net/hubfs/23538164/trans%20color%203.png", displayName: "Sales Forecasting", systemRegistryId:1 }
};

const SystemCard = ({systemInternalName, setCurrentSystem }: 
  {systemInternalName: string, setCurrentSystem: any}) => {

  const handleClick = (event: any) => {
    setCurrentSystem(systemInternalName);
  };

  return (
    <Card className="max-w-[400px]">
      <CardHeader className="flex gap-3">
        <Image
          alt={SystemsList[systemInternalName].displayName + " logo"}
          src={SystemsList[systemInternalName].logoURL}
          height={132}
        />
      </CardHeader>
      <Divider/>
      <CardBody><h1>{SystemsList[systemInternalName].displayName}</h1></CardBody>
      <Divider/>
      <CardFooter>
        <Button onClick={ event => handleClick(event)}>Manage Pipeline Runs</Button>
      </CardFooter>
    </Card>
  );
}

const Menu = ({ setCurrentSystem }: 
  {setCurrentSystem: any}) => {
  return (
    <>
    <main className="p-24">
    <div className="flex flex-col items-center w-full">
    <div className="flex justify-evenly items-start w-full h-screen pt-48 gap-3">
    <SystemCard
      systemInternalName="Apprise"
      setCurrentSystem={setCurrentSystem} />

    <SystemCard
      systemInternalName="Dataverse"
      setCurrentSystem={setCurrentSystem} />

    <SystemCard
      systemInternalName="Netsuite" 
      setCurrentSystem={setCurrentSystem} />

    <SystemCard
      systemInternalName="SalesForecasting" 
      setCurrentSystem={setCurrentSystem} />
    </div>
    </div>
    </main>
    </>
  );
}

const PipeLineEditor = ({ setCurrentSystem, currentSystem }: {setCurrentSystem: any, currentSystem: any}) => {
  const modesInit: [ ModeInfo ] = [
    {modeName: "All", isRunning: false, records: [
      {tableName: "Test", loadType: "", interval: 0, enabled: false}
    ]}
  ];

  const fetcher = getRecordTypes;

  const {data, error, isLoading, isValidating} = useSWR('/api/dwcDemoGetRecordTypes?id=' + SystemsList[currentSystem].systemRegistryId, fetcher);

  const {data: modeListData, error: modeListError, isLoading:  modeListIsLoading, isValidating: modeListIsValidating} = useSWR('/api/dwcDemoGetModes?system=dataverse', fetcher);

  console.log("Data:")
  console.log(data);



  const [createModeState, setCreateModeState] = useState(false);

  const [modes, setModes] = useState(modesInit);

  const firstTab: string = "0";

  const [selected, setSelected] = useState(firstTab);

  const [inputValue, setInputValue] = useState('');

  const handleInputChange = (e: any) => {
      setInputValue(e.target.value);
  };

  const handleButtonClick = () => {
      console.log('Input value:', inputValue); // Or any other logic
      const newModes: any = [... modes, {modeName: inputValue, isRunning: false}];
      setModes(newModes);
      setCreateModeState(false);
  };

  var counter = 0;

  const tabs = modes.map((mode) =>
    <Tab
          key={counter++}
          title={
            <div className="flex items-center space-x-2">
              <span>{mode.modeName}</span>
              {mode.isRunning == true ? (<Chip size="sm" color="success">Running</Chip>) : (<Chip size="sm" color="warning">Not Running</Chip>)}
            </div>
          }
        />
  );

  var tableEntries = null

  var recordCount = 0;

  if (!isLoading && !modeListIsLoading)
  {
    const modeData: [ ModeInfo ] = modeListData.map((modeDataLakeData: any) => (
      {modeName: modeDataLakeData.name, isRunning: false, records: modeDataLakeData.record_types.map((record_type: any) => (
          {tableName: Object.keys(record_type)[0],
            loadType: record_type[Object.keys(record_type)[0]].load_type,
            interval: record_type[Object.keys(record_type)[0]].interval,
            enabled: record_type[Object.keys(record_type)[0]].enabled}
        ))
      }
    ));

    setModes(modeData);

    tableEntries = data.map((table: any) =>
      <><h1>{table["recordType"]}</h1>
        <div className="flex items-center space-x-2">
        <Select label="Load Type" className="max-w-xs">
            <SelectItem key="full" value="full">
              Full
            </SelectItem>
            <SelectItem key="incremental" value="incremental">
              Incremental
            </SelectItem>
        </Select>
          <Input type="number" variant="underlined" label="Interval" />
          <Switch defaultSelected aria-label="Automatic updates"/>
        </div></>
    );
    recordCount = data.length;
  }



  const handleRunClick = (event: any) => {
    var copy: [ ModeInfo ] = [...modes];
    try {
      copy[Number(selected)].isRunning = true;
      setModes(copy);
    }
    catch (e: unknown)
    {

    }
  };

  const handleStopClick = (event: any) => {
    try {
      var copy: [ ModeInfo ] = [...modes];
      copy[Number(selected)].isRunning = false;
      setModes(copy);
    }
    catch (e: unknown)
    {

    }
  };

  const handleClick = (event: any) => {
    setCurrentSystem("menu");
  };

  return (
    <>
    <Navbar>
    <NavbarContent justify="start">
        <NavbarItem className="hidden lg:flex">
          <Button onClick={ event => handleClick(event)} color="primary" href="#" variant="flat">
              Back
            </Button>
        </NavbarItem>
      </NavbarContent>
      <NavbarContent className="hidden sm:flex gap-4" justify="center">
        <NavbarItem>
            <Image src={SystemsList[currentSystem].logoURL} height={100} width={100}></Image>
          </NavbarItem>
      </NavbarContent>
    </Navbar>
    <main className="p-24 h-full">

    <Card className="flex justify-evenly items-start w-full">
      <CardHeader className="justify-between">
        <div className="flex gap-5">
          <div className="flex flex-col gap-1 items-start justify-center">
            {!isNaN(Number(selected)) && modes[Number(selected)].isRunning ? (<h1>Status: Running</h1>) : (<h1>Status: Not Running</h1>)}
          </div>
        </div>
      </CardHeader>
      <CardBody>
      {!isNaN(Number(selected)) && modes[Number(selected)].isRunning ? (<Button color="danger" onClick={ event => handleStopClick(event)} > Stop </Button> ) : (<Button color="success" onClick={ event => handleRunClick(event)}> Run </Button> )}
      
      </CardBody>
      <CardFooter className="gap-3">
      <div className="flex gap-1">
          <p className=" text-default-400 text-small">Current Mode:</p>
          <p className="font-semibold text-default-400 text-small">{isNaN(Number(selected)) ? "null" : modes[Number(selected)].modeName}</p>
        </div>
        <div className="flex gap-1">
          <p className=" text-default-400 text-small">Current System:</p>
          <p className="font-semibold text-default-400 text-small">{SystemsList[currentSystem].displayName}</p>
        </div>
        
      </CardFooter>
    </Card>
    <Card className="flex justify-evenly items-start w-full h-full">
      <CardHeader className="justify-between">
        <div className="flex gap-5">
          <div className="flex flex-col gap-1 items-start justify-center">
            <h1>Modes</h1>
          </div>
          <Dropdown>
            <DropdownTrigger>
              <Button 
                variant="bordered" 
              >
                Manage
              </Button>
            </DropdownTrigger>
            <DropdownMenu 
              aria-label="Action event example" 
              onAction={(key) => {
                if (key == "new")
                  {
                    setCreateModeState(true);
                  }
              }}
            >
              <DropdownItem key="new">New Mode</DropdownItem>
              <DropdownItem key="delete" className="text-danger" color="danger">
                Delete Mode
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>
      </CardHeader>
      <CardBody>
      <div className="flex w-full flex-col">
        
      {createModeState == true ? (
      <div className="flex items-center space-x-2">
        <Input onChange={handleInputChange} label="Mode Name" />
        <Button onClick={handleButtonClick}>+</Button>
      </div>) : null}
      
      {!isLoading && !modeListIsLoading ? (<>
      <Tabs 
        selectedKey={selected}
        onSelectionChange={setSelected}
        aria-label="Options" 
        color="primary" 
        variant="underlined"
        classNames={{
          tabList: "gap-6 w-full relative rounded-none p-0 border-b border-divider",
          cursor: "w-full bg-[#22d3ee]",
          tab: "max-w-fit px-0 h-12",
          tabContent: "group-data-[selected=true]:text-[#06b6d4]"
        }}
      >
        {tabs}
      </Tabs>
      {tableEntries}</>) : (<Spinner />)}
      
      
    </div>  
      </CardBody>
      <CardFooter className="gap-3">
      <div className="flex gap-1">
          <p className=" text-default-400 text-small">Number of records:</p>
          <p className="font-semibold text-default-400 text-small">{recordCount}</p>
        </div>
        
      </CardFooter>
    </Card>
    </main>
    </>
  );
}


export default function Home() {

  const [currentSystem, setCurrentSystem] = useState("menu");

  return (
    <>
        
        {currentSystem == "menu"
           ? (<Menu setCurrentSystem={setCurrentSystem}></Menu>)
           : (<PipeLineEditor setCurrentSystem={setCurrentSystem} currentSystem={currentSystem}></PipeLineEditor>)
          }
    </>
  );


  
}
