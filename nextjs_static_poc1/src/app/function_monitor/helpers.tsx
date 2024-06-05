'use client'
import React, { useState, useEffect } from 'react';
import useSWR from 'swr';

import {Card, CardHeader, CardFooter, Divider, Accordion, AccordionItem, Code, Chip, Button} from "@nextui-org/react";

import {Spinner} from "@nextui-org/react";

import { Properties } from 'csstype';

import {Table, TableHeader, TableColumn, TableBody, TableRow, TableCell} from "@nextui-org/react";

import {Tabs, Tab} from "@nextui-org/react";

import { Gantt, Task, ViewMode} from 'gantt-task-react';

import { useRouter } from 'next/navigation';


import "gantt-task-react/dist/index.css";

export const fetcher = async (url: string): Promise<string> => {
    const response = await fetch(url);
    return response.json();
  };

const runningStr = "Running";
const completedStr = "Completed";

export function UTCStrToLocal(date: string): Date {
  var utc = new Date(date);
  var offset = utc.getTimezoneOffset();

  var local = new Date(utc.getTime() + offset * 60000);

  return local;
}

export function formatDateToLocal(date: string): string {
    var local = UTCStrToLocal(date);
    return local.toLocaleDateString("en-US", { hour: 'numeric', minute: 'numeric', hour12: true });
}

export function formatMSAsTime(timeMS: number): string {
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

export const TimeSince = ({ startDate, endDate, isEndDateNow }: {startDate: Date, endDate: Date, isEndDateNow: boolean}) => {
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

export const errorMessage = "There was an error loading the information. Please contact the C-Level Analytics team.";

export type RunInformation = {
    task: string;
    status: string;
    start_time: string;
    end_time: string;
    instanceId: string;
    fullElement: any;
  };

export function StatusIndicator({status}: {status: string}) {

    return (<>{(status == completedStr ? (<Chip color="success">{status}</Chip>) : (<Chip color="warning">{status}</Chip>))}</>)
  }

export function HistoryTable({instanceId}: {instanceId: string})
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

export function GanttChart({instanceId}: {instanceId: string})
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

export function IntegrationCard({runInfo}: {runInfo: RunInformation}) {
    const [seconds, setSeconds] = useState(0);

    const router = useRouter();

    useEffect(() => {
      const interval = setInterval(() => {
        setSeconds(prevSeconds => prevSeconds + 1);
      }, 1000);
  
      // Cleanup interval on component unmount
      return () => clearInterval(interval);
    }, []);

    const moreDetailsPressed = () => {
        router.push('/function_monitor/details?uuid=' + runInfo.instanceId)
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

export const styles: { container: Properties<string | number> } = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '70%', // full viewport height
    width: '100%',  // full viewport width
    position: 'absolute',
  },
};

export function processRunInfoElement(element: any): RunInformation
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