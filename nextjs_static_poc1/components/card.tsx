'use client'

import {Card, CardHeader, CardBody, CardFooter, Divider, Link, Image} from "@nextui-org/react";

interface CustomCardProps {
    name: string;
    content: string;
    footer: string;
}

const CustomCard = ({ name, content, footer }: CustomCardProps) => {
    return (
        <Card isBlurred shadow="sm" className="">
            <CardHeader className="flex gap-3">
                <h1>{name}</h1>
            </CardHeader>
            <Divider/>
            <CardBody>
                <p>{content}</p>
            </CardBody>
            <Divider/>
            <CardFooter>
                <h2>{footer}</h2>
            </CardFooter>
        </Card>
    );
  }
  
export default CustomCard;