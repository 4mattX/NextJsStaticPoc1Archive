'use client'
import React from "react";
import { AppShell, Burger, Image, Avatar } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import Main from "./main";

export default function App() {
    const [opened, { toggle }] = useDisclosure();

    return (
        <AppShell
            header={{ height: 100 }}
            navbar={{
                width: 300,
                breakpoint: 'sm',
                collapsed: { mobile: !opened },
            }}
            padding="md"
        >
            <AppShell.Header style={{ alignContent:'center'}}>
                <Burger
                    opened={opened}
                    onClick={toggle}
                    hiddenFrom="sm"
                    size="sm"
                />
                <div style={{ display: 'flex', justifyContent: 'flex-end', padding: 20}}>
                    <Image
                        src="clevelheader.png"
                        radius="md"
                        h={50}
                        w="auto"
                        fit="contain"
                    />
                </div>
            </AppShell.Header>

            <AppShell.Main>
                <Main />
            </AppShell.Main>
        </AppShell>
    );
}