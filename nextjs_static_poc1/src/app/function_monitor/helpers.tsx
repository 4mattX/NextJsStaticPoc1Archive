'use client'
import React, { useState, useEffect, useRef } from 'react';
import useSWR from 'swr';

import { Card, CardBody, CardHeader, CardFooter, Divider, Accordion, AccordionItem, Code, Chip, Button, Snippet } from "@nextui-org/react";

import { Spinner } from "@nextui-org/react";

import { Properties } from 'csstype';

import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@nextui-org/react";

import { Tabs, Tab } from "@nextui-org/react";


import { useRouter } from 'next/navigation';

import mermaid from "mermaid"

const DEFAULT_CONFIG = {
    startOnLoad: true,
    theme: "forest",
    logLevel: "fatal",
    securityLevel: "strict",
    arrowMarkerAbsolute: false,
    flowchart: {
        htmlLabels: true,
        curve: "linear",
    },
    sequence: {
        diagramMarginX: 50,
        diagramMarginY: 10,
        actorMargin: 50,
        width: 150,
        height: 65,
        boxMargin: 10,
        boxTextMargin: 5,
        noteMargin: 10,
        messageMargin: 35,
        mirrorActors: true,
        bottomMarginAdj: 1,
        useMaxWidth: true,
        rightAngles: false,
        showSequenceNumbers: false,
    },
    gantt: {
        titleTopMargin: 25,
        barHeight: 20,
        barGap: 4,
        topPadding: 50,
        leftPadding: 75,
        gridLineStartPadding: 35,
        fontSize: 11,
        fontFamily: '"Open-Sans", "sans-serif"',
        numberSectionStyles: 4,
        axisFormat: "%Y-%m-%d",
    },
}

const Mermaid = ({ chart, config }: { chart: string, config: any }) => {

    // Mermaid initilize its config
    mermaid.initialize({ ...DEFAULT_CONFIG, ...config })

    useEffect(() => {
        mermaid.contentLoaded()
    }, [config])

    if (!chart) return null
    return (
        <div className="mermaid">
            {chart}
        </div>
    )



}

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

export const TimeSince = ({ startDate, endDate, isEndDateNow }: { startDate: Date, endDate: Date, isEndDateNow: boolean }) => {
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

    if (isEndDateNow) {
        return (
            <>{formatMSAsTime(seconds)}</>
        );
    }
    else {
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

export function StatusIndicator({ status }: { status: string }) {

    return (<>{(status == completedStr ? (<Chip color="success">{status}</Chip>) : (<Chip color="warning">{status}</Chip>))}</>)
}

const statusMapping: { [key: string]: string } = {
    ExecutionStarted: 'primary',
    ExecutionCompleted: 'success',
    ExecutionFailed: 'danger',
    ExecutionTerminated: 'danger',
    TaskCompleted: 'warning',
    TaskFailed: 'warning'
};

function mapStatus(status: string): string {
    return statusMapping[status] || 'default';
}

type ButtonType = "default" | "primary" | "secondary" | "success" | "warning" | "danger" | undefined;

function castToStatusType(value: string): ButtonType {
    const status = mapStatus(value);
    if (["default", "primary", "secondary", "success", "warning", "danger"].includes(status)) {
        return status as ButtonType;
    }
    return "default";
}

// ExecutionStarted: primary,ExecutionCompleted: success,ExecutionFailed: danger,ExecutionTerminated: danger,TaskCompleted: success,TaskFailed: danger
export function EventTypeIndicator({ status }: { status: string }) {
    return (<Chip size="lg" color={castToStatusType(status)}>{status}</Chip>)
}

export function HistoryTable({ instanceId, swrSettings }: { instanceId: string, swrSettings: any }) {
    const { data, error, isLoading } = useSWR(`/api/getHistory?instance=${instanceId}`, fetcher, swrSettings);
    if (isLoading) {
        return (<Spinner label="Loading..." color="default" labelColor="foreground" />);
    }
    else if (error) {
        return (<>{errorMessage}</>);
    }

    const input: any = data;
    if (input != undefined) {
        var counter = 0;
        const elements = input.history.map((element: any) => (
            <Card isBlurred key={counter++} shadow="sm">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 m-5">
                    <div><EventTypeIndicator status={element.EventType}></EventTypeIndicator></div>
                    <div>{formatDateToLocal(element.Timestamp)}</div>
                    <div>{element.Name}</div>
                </div>
            </Card>
        ));

        return (<Card shadow='lg'>
            <CardHeader className="flex gap-3">
                <div className="flex flex-col">
                    <p className="text-md">Run Events</p>
                </div>
            </CardHeader>
            <Divider />
            <CardBody>
                {elements}
            </CardBody>
            <Divider />
        </Card>);
    }
    else {
        return (<>{errorMessage}</>);
    }

}



export function GanttChart({ instanceId }: { instanceId: string }) {

    const { data, error, isLoading } = useSWR(`/api/getHistory?instance=${instanceId}`, fetcher);
    if (isLoading) {
        return (<Spinner label="Loading..." color="default" labelColor="foreground" />);
    }
    else if (error) {
        return (<>{errorMessage}</>);
    }


    const input: any = data;
    if (input != undefined) {
        var counter = 0;

        var ganttDiagram = `gantt\n\ttitle Execution History\n\tdateFormat YYYY-MM-DDTHH:mm:ss.SSS\n\taxisFormat %H:%M:%S.%L\n\tsection Run\n`;
        for (var i = 0; i < input.history.length; i++) {
            const currentIndex = input.history[i];
            if (currentIndex.EventType == "ExecutionCompleted") {
                var lineStr = `\tTask Run :done, ${currentIndex.ScheduledTime}, ${Math.round(currentIndex.DurationInMs)}ms\n`
                ganttDiagram += lineStr;
            }
            ganttDiagram += `\tsection Tasks\n`

        }
        for (var i = 0; i < input.history.length; i++) {
            const currentIndex = input.history[i];
            if (currentIndex.EventType == "TaskCompleted") {
                var lineStr = `\t${currentIndex.Name} :done, ${currentIndex.ScheduledTime}, ${Math.round(currentIndex.DurationInMs)}ms\n`
                ganttDiagram += lineStr;
            }


        }
        if (true) {

            return (
                <Card>
                    <Mermaid config={{
                        startOnLoad: true,
                        theme: "dark",
                        logLevel: "fatal",
                        securityLevel: "strict",
                        arrowMarkerAbsolute: false,
                        flowchart: {
                            htmlLabels: true,
                            curve: "linear"
                        },
                        sequence: {
                            diagramMarginX: 50,
                            diagramMarginY: 10,
                            actorMargin: 50,
                            width: 150,
                            height: 65,
                            boxMargin: 10,
                            boxTextMargin: 5,
                            noteMargin: 10,
                            messageMargin: 35,
                            mirrorActors: true,
                            bottomMarginAdj: 1,
                            useMaxWidth: true,
                            rightAngles: false,
                            showSequenceNumbers: false
                        },
                        gantt: {
                            titleTopMargin: 25,
                            barHeight: 20,
                            barGap: 4,
                            topPadding: 50,
                            leftPadding: 75,
                            gridLineStartPadding: 35,
                            fontSize: 16,
                            fontFamily: '"Open-Sans", "sans-serif"',
                            numberSectionStyles: 4,
                            axisFormat: "%Y-%m-%d"
                        }
                    }} chart={ganttDiagram} />
                </Card>
            );
        }
        else {
            return (<>{errorMessage}</>);
        }

    }
    else {
        return (<>{errorMessage}</>);
    }

}

export function IntegrationCard({ runInfo, swrSettings }: { runInfo: RunInformation, swrSettings: any }) {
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
        <Divider />
        <Divider />
        <CardFooter>
            <Accordion>
                <AccordionItem key="1" aria-label="Run Information" subtitle="Press to expand" title="Run Information">
                    <div className="flex flex-col gap-5 m-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>Run Status: <StatusIndicator status={runInfo.status}></StatusIndicator></div>
                            <div>Instance ID: <Snippet symbol=''><div className="text-wrap">{runInfo.instanceId}</div></Snippet></div>
                            <div>Run time: <TimeSince isEndDateNow={runInfo.end_time == "Now"} startDate={UTCStrToLocal(runInfo.fullElement.createdTime)} endDate={UTCStrToLocal(runInfo.fullElement.lastUpdatedTime)}></TimeSince></div>
                        </div>

                        <HistoryTable instanceId={runInfo.instanceId} swrSettings={swrSettings}></HistoryTable>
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

export const styles2: { container: Properties<string | number> } = {
    container: {
        height: '90%', // full viewport height
        width: '100%',  // full viewport width
        position: 'absolute',
    },
    
};

export function processRunInfoElement(element: any): RunInformation {
    return {
        task: element.name,
        status: element.runtimeStatus,
        start_time: formatDateToLocal(element.createdTime),
        end_time: (element.runtimeStatus !== runningStr ? formatDateToLocal(element.lastUpdatedTime) : "Now"),
        instanceId: element.instanceId,
        fullElement: element
    }
}