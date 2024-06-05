'use client'
import React, { useState, useEffect } from 'react';
import { DonutChart } from '@mantine/charts';
import useSWR from 'swr';
import { useMemo } from 'react';

import {Accordion, AccordionItem} from "@nextui-org/react";

import {Button} from "@nextui-org/react";
import {Chip} from "@nextui-org/react";

import {Card, CardHeader, CardBody, CardFooter, Divider, Image} from "@nextui-org/react";

import {Spinner} from "@nextui-org/react";

import {Code} from "@nextui-org/code";

import { Properties } from 'csstype';

import {Table, TableHeader, TableColumn, TableBody, TableRow, TableCell} from "@nextui-org/react";

import { BrowserRouter as Router, Route, Routes, Link, useNavigate, useParams } from 'react-router-dom';

import {Tabs, Tab} from "@nextui-org/react";

import { Gantt, Task, EventOption, StylingOption, ViewMode, DisplayOption } from 'gantt-task-react';


import "gantt-task-react/dist/index.css";

import {
    MantineReactTable,
    useMantineReactTable,
    type MRT_ColumnDef,
  } from 'mantine-react-table';
import { run } from 'node:test';

// export const data = [
// { name: 'USA', value: 400, color: 'indigo.6' },
// { name: 'India', value: 300, color: 'yellow.6' },
// { name: 'Japan', value: 100, color: 'teal.6' },
// { name: 'Other', value: 200, color: 'gray.6' },
// ];

const fetcher = async (url: string): Promise<string> => {
    const response = await fetch(url);
    return response.json();
  };

const runningStr = "Running";
const completedStr = "Completed";

function UTCStrToLocal(date: string): Date {
  var utc = new Date(date);
  var offset = utc.getTimezoneOffset();

  var local = new Date(utc.getTime() + offset * 60000);

  return local;
}

function formatDateToLocal(date: string): string {
    var local = UTCStrToLocal(date);
    return local.toLocaleDateString("en-US", { hour: 'numeric', minute: 'numeric', hour12: true });
}

function formatMSAsTime(timeMS: number): string {
  const seconds = Math.floor((timeMS / 1000) % 60);
  const minutes = Math.floor((timeMS / (1000 * 60)) % 60);
  const hours = Math.floor((timeMS / (1000 * 60 * 60)) % 24);
  const days = Math.floor(timeMS / (1000 * 60 * 60 * 24));

  const timeComponents: string[] = [];

  if (days > 0) {
      timeComponents.push(`${days} day${days !== 1 ? 's' : ''}`);
  }
  if (hours > 0) {
      timeComponents.push(`${hours} hour${hours !== 1 ? 's' : ''}`);
  }
  if (minutes > 0) {
      timeComponents.push(`${minutes} minute${minutes !== 1 ? 's' : ''}`);
  }
  timeComponents.push(`${seconds} second${seconds !== 1 ? 's' : ''}`);

  return timeComponents.join(', ') || '0 seconds';
}

const TimeSince = ({ startDate, endDate, isEndDateNow }: {startDate: Date, endDate: Date, isEndDateNow: boolean}) => {
  const [seconds, setSeconds] = useState(0);

    useEffect(() => {
      const calculateSecondsPassed = () => {
        const now = new Date();
        const difference = now.getTime() - startDate.getTime();
        setSeconds(difference);
      };

      // Calculate initially
      calculateSecondsPassed();

      const interval = setInterval(calculateSecondsPassed, 1000);

      // Cleanup interval on component unmount
      return () => clearInterval(interval);
    }, [startDate]);
  
  if (isEndDateNow)
  {
    return (
        <>{formatMSAsTime(seconds)}</>
    );
  }
  else
  {
    return (
      <>{formatMSAsTime(endDate.getTime() - startDate.getTime())}</>
    );
  }
  
};

const errorMessage = "There was an error loading the information. Please contact the C-Level Analytics team.";

type RunInformation = {
    task: string;
    status: string;
    start_time: string;
    end_time: string;
    instanceId: string;
    fullElement: any;
  };

function StatusIndicator({status}: {status: string}) {

    return (<>{(status == completedStr ? (<Chip color="success">{status}</Chip>) : (<Chip color="warning">{status}</Chip>))}</>)
  }

function HistoryTable({instanceId}: {instanceId: string})
{
  const { data, error, isLoading } = useSWR(`/api/getHistory?instance=${instanceId}`, fetcher);
  if (isLoading)
  {
    return (<Spinner label="Loading..." color="default" labelColor="foreground"/>);
  }
  else if (error)
  {
    return (<>{errorMessage}</>);
  }

  const input: any = data;
  if (input != undefined)
  {
    var counter = 0;
    const elements = input.history.map((element: any) => (
      <TableRow key={counter++}>
        <TableCell>{formatDateToLocal(element.Timestamp)}</TableCell>
        <TableCell><Chip>{element.EventType}</Chip></TableCell>
        <TableCell><Code>{element.Name}</Code></TableCell>
      </TableRow>
    ));

    return (
      <Table aria-label="Example static collection table">
        <TableHeader>
          <TableColumn>Time</TableColumn>
          <TableColumn>Event Type</TableColumn>
          <TableColumn>Name</TableColumn>
        </TableHeader>
        <TableBody>
          {elements}
        </TableBody>
        </Table>
        );
  }
  else
  {
    return (<>{errorMessage}</>);
  }
  
}

function GanttChart({instanceId}: {instanceId: string})
{
  const { data, error, isLoading } = useSWR(`/api/getHistory?instance=${instanceId}`, fetcher);
  if (isLoading)
  {
    return (<Spinner label="Loading..." color="default" labelColor="foreground"/>);
  }
  else if (error)
  {
    return (<>{errorMessage}</>);
  }

  const input: any = data;
  if (input != undefined)
  {
    var counter = 0;

    let tasks: Task[] = [ ];

    for (var i = 0; i < input.history.length; i++)
    {
      const currentIndex = input.history[i];
      console.log(currentIndex)
      if (currentIndex.EventType == "TaskCompleted")
      {
        tasks.push({
          start: UTCStrToLocal(currentIndex.Timestamp),
        end: new Date(UTCStrToLocal(currentIndex.Timestamp).getTime() + currentIndex.DurationInMs),
        name: currentIndex.Name,
        id: 'Task 0',
        type:'task',
        progress: 100,
        isDisabled: true,
        styles: { progressColor: '#ffbb54', progressSelectedColor: '#ff9e0d' },
        })
      }
    }
    if (tasks.length != 0)
    {
      return (
        <Card>
          <Gantt columnWidth={100} listCellWidth="" viewMode={ViewMode.Hour} tasks={tasks} />
        </Card>
          );
    }
    else
    {
      return (<>{errorMessage}</>);
    }
    
  }
  else
  {
    return (<>{errorMessage}</>);
  }
  
}

function IntegrationCard({runInfo}: {runInfo: RunInformation}) {
    const [seconds, setSeconds] = useState(0);

    let navigate = useNavigate();

    useEffect(() => {
      const interval = setInterval(() => {
        setSeconds(prevSeconds => prevSeconds + 1);
      }, 1000);
  
      // Cleanup interval on component unmount
      return () => clearInterval(interval);
    }, []);

    const moreDetailsPressed = () => {
      navigate('/function_monitor/details/' + runInfo.instanceId)
    }

    return (<Card>
    <CardHeader className="flex gap-3">
      <div className="flex flex-col">
        <p className="text-md">{runInfo.task}</p>
        <p className="text-small text-default-500">{runInfo.start_time} - {runInfo.end_time}</p>
      </div>
    </CardHeader>
    <Divider/>
    <Divider/>
    <CardFooter>
        <Accordion>
      <AccordionItem key="1" aria-label="Run Information" subtitle="Press to expand" title="Run Information">
      <div className="flex flex-col gap-5">
        <div>Run Status: <StatusIndicator status={runInfo.status}></StatusIndicator></div>
        <div>Instance ID: <Code>{runInfo.instanceId}</Code></div>
        <div>Run time: <TimeSince isEndDateNow={runInfo.end_time == "Now"} startDate={UTCStrToLocal(runInfo.fullElement.createdTime)} endDate={UTCStrToLocal(runInfo.fullElement.lastUpdatedTime)}></TimeSince></div>
        
        <HistoryTable instanceId={runInfo.instanceId}></HistoryTable>
        
        <Button onPress={moreDetailsPressed}>More Details...</Button>
        </div>
      </AccordionItem>
    </Accordion>
    </CardFooter>
  </Card>)
}

const styles: { container: Properties<string | number> } = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '70%', // full viewport height
    width: '100%',  // full viewport width
    position: 'absolute',
  },
};

function processRunInfoElement(element: any): RunInformation
{
  return {
    task: element.name,
    status: element.runtimeStatus,
    start_time: formatDateToLocal(element.createdTime),
    end_time: (element.runtimeStatus !== runningStr ? formatDateToLocal(element.lastUpdatedTime) : "Now"),
    instanceId: element.instanceId,
    fullElement: element
  }
}

function IntegrationListMenu({}) {



    const truncateSize = 20;
    const truncate = (input: string) =>
        input?.length > truncateSize ? `${input.substring(0, truncateSize)}...` : input;

    const { data, error, isLoading } = useSWR('/api/getFuncRuns', fetcher);

    const input: any = data;

    var elements: [ RunInformation ] = [
        { task: "Orchestrate", status: "running", start_time: '5-15-2024 8:06 PM', end_time: '-', instanceId: '', fullElement: {} }
      ];

    if (!isLoading && input != undefined)
    {
        elements = input.map((element: any) => (
          processRunInfoElement(element)
        ));
    }
    
    
    //const response = fetch('/api/functionMonitorTest');
    //console.log("Test")

    const rows = elements.map((element: any) => (
        <AccordionItem key={element.instanceId} aria-label={element.task} title={<>{truncate(element.task)} <Chip>{element.start_time}</Chip> <StatusIndicator status={element.status} /></>}>
            <IntegrationCard runInfo={element}/>
        </AccordionItem>
        ));

    if (isLoading)
    {
        return (
            <div style={styles.container}>
                <Spinner label="Loading..." color="default" labelColor="foreground"/>
            </div>
        );
    }
    else if (error)
    {
      return (<div style={styles.container}>
          {errorMessage}
          </div>)
    }
    else
    {
        return (
            <>
            <Accordion>
                {rows}
            </Accordion>
            </>
        );
    }
}

function DetailsPage({}) {
  let { uuid } = useParams();
  //const uuid = '6ee54f0a-dc3c-46c5-9d6b-79b0e72b7e3f';

  const { data, error, isLoading } = useSWR(`/api/getDetails?instance=${uuid}`, fetcher);

  if (uuid == undefined || error)
  {
    return (<div style={styles.container}>
      {errorMessage}
      </div>);
  }
  else if (isLoading)
  {
    return (
      <div style={styles.container}>
          <Spinner label="Loading..." color="default" labelColor="foreground"/>
      </div>
    );
  }
  if (data == undefined)
  {
    return (<div style={styles.container}>
      {errorMessage}
      </div>);
  }

  const input: any = data;
  const runInfo = processRunInfoElement(input);
  return (<>
  <Card>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 m-5">
    <div>Name: {runInfo.task}</div>
    <div>Run Status: <StatusIndicator status={runInfo.status}></StatusIndicator></div>
    <div>Instance ID: <Code>{runInfo.instanceId}</Code></div>
    <div>Run time: <TimeSince isEndDateNow={runInfo.end_time == "Now"} startDate={UTCStrToLocal(runInfo.fullElement.createdTime)} endDate={UTCStrToLocal(runInfo.fullElement.lastUpdatedTime)}></TimeSince></div>
    <div>Start Time: {runInfo.start_time}</div>
    {runInfo.end_time == "Now" ? null : <div>End Time: {runInfo.end_time}</div>} 
    </div>
  </Card>
  <Tabs aria-label="Options">
  <Tab key="runinfo" title="Run Info">
      <HistoryTable instanceId={runInfo.instanceId}/>
    </Tab>
    <Tab key="chart" title="Chart">
      <GanttChart instanceId={runInfo.instanceId}/>
    </Tab>
  </Tabs>
  </>);
}

export default function Main() {

  // return (
  //   <Router>
  //     <Routes>
  //       <Route path="/function_monitor/" element={<DetailsPage/>} />
  //       <Route path="/function_monitor/details/:uuid" element={<DetailsPage/>} />
  //     </Routes>
  //   </Router>)

  return (
    <Router>
      <Routes>
        <Route path="/" element={<IntegrationListMenu/>} />
        <Route path="/function_monitor/" element={<IntegrationListMenu/>} />
        <Route path="/function_monitor/details/:uuid" element={<DetailsPage/>} />
      </Routes>
    </Router>)
  
    

    
        // const rows = elements.map((element: any) => (
        //     <Table.Tr key={element.instanceId}>
        //         <Table.Td>{element.task}</Table.Td>
        //         <Table.Td>
        //         <StatusIndicator status={element.status} />
        //         </Table.Td>
        //         <Table.Td>{element.start_time}</Table.Td>
        //         <Table.Td>{element.end_time}</Table.Td>
        //         <Table.Td><Button>More Details...</Button></Table.Td>
        //     </Table.Tr>
        //     ));
    
        //     return (
        //         <>
        //         <Table.ScrollContainer minWidth={250}>
        //         <Table>
        //         <Table.Thead>
        //             <Table.Tr>
        //             <Table.Th>Task</Table.Th>
        //             <Table.Th>Status</Table.Th>
        //             <Table.Th>Start Time ({Intl.DateTimeFormat().resolvedOptions().timeZone})</Table.Th>
        //             <Table.Th>End Time ({Intl.DateTimeFormat().resolvedOptions().timeZone})</Table.Th>
        //             <Table.Th></Table.Th>
        //             </Table.Tr>
        //         </Table.Thead>
        //         <Table.Tbody>{rows}</Table.Tbody>
        //         </Table>
        //     </Table.ScrollContainer>
        //         </>
        //     );
    //    }
    

        // const table = useMantineReactTable({
        //     columns,
        //     elements, //must be memoized or stable (useState, useMemo, defined outside of this component, etc.)
        //   });

        // if (!isLoading)
        // {
        //     return (
        //         <>
        //         <MantineReactTable table={table} />;
        //         </>
        //     );
        // }
        // else
        // {
        //     return (<></>)
        // }
        
}