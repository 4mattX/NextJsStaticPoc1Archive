// DbxService.ts

// Service to interface with Databricks

type Widget = {
    name: {
        shortName: string;
        fullName: string;
    };
    manufacturer: string;
    modelNumber: string;
}


interface GetWidgets {
    () : Promise<Widget[]>
}

const getWidgets: GetWidgets = async () => {

    // TODO: Temp - stubbing out call
    const widgets: Widget[] = [
        {
            name: {
                shortName: "Widget1",
                fullName: "Super Widget 1000"
            },
            manufacturer: "WidgetCo",
            modelNumber: "WIDG-1000"
        },
        {
            name: {
                shortName: "Widget2",
                fullName: "Ultra Widget 2000"
            },
            manufacturer: "WidgetWorks",
            modelNumber: "WIDG-2000"
        },
        {
            name: {
                shortName: "Widget3",
                fullName: "Mega Widget 3000"
            },
            manufacturer: "MegaCorp",
            modelNumber: "WIDG-3000"
        },
        {
            name: {
                shortName: "Widget4",
                fullName: "Fantastic Widget 4000"
            },
            manufacturer: "FantasticWidgets Inc.",
            modelNumber: "WIDG-4000"
        },
        {
            name: {
                shortName: "Widget5",
                fullName: "Epic Widget 5000"
            },
            manufacturer: "WidgetEmpire",
            modelNumber: "WIDG-5000"
        },
        {
            name: {
                shortName: "Widget6",
                fullName: "Amazing Widget 6000"
            },
            manufacturer: "AmazingTech",
            modelNumber: "WIDG-6000"
        },
        {
            name: {
                shortName: "Widget7",
                fullName: "Incredible Widget 7000"
            },
            manufacturer: "IncredibleWidgets Ltd.",
            modelNumber: "WIDG-7000"
        },
        {
            name: {
                shortName: "Widget8",
                fullName: "Powerful Widget 8000"
            },
            manufacturer: "PowerCo",
            modelNumber: "WIDG-8000"
        },
        {
            name: {
                shortName: "Widget9",
                fullName: "Dynamic Widget 9000"
            },
            manufacturer: "DynamicCorp",
            modelNumber: "WIDG-9000"
        },
        {
            name: {
                shortName: "Widget10",
                fullName: "Supreme Widget 10000"
            },
            manufacturer: "SupremeWidgets Inc.",
            modelNumber: "WIDG-10000"
        }
    ];

    // TODO: Add 5 second delay, Remove after testing
    await (new Promise(r => setTimeout(r, 1000)))

    return Promise.resolve(widgets);
}

export type {Widget};
export { getWidgets }