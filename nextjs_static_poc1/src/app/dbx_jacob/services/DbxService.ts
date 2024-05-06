// DbxService.ts

// Service to interface with Databricks

type LineItem = {
    l_orderkey: string;
    l_partkey: string;
    l_suppkey: string;
    l_linenumber: string;
    l_quantity: string;
    l_extendedprice: string;
    l_discount: string;
    l_tax: string;
    l_returnflag: string;
    l_linestatus: string;
    l_shipdate: string;
    l_commitdate: string;
    l_receiptdate: string;
    l_shipinstruct: string;
    l_shipmode: string;
    l_comment: string;
}


interface GetWidgets {
    () : Promise<LineItem[]>
}

const getWidgets: GetWidgets = async () => {

    // TODO: Temp - stubbing out call
    let widgets: LineItem[] = [];

    console.log("HELLO WORLD");

    const response = await fetch('/api/GetDbxData1', {method: "POST"});

    console.log("DB RESPONSE:");

    const dataJson = JSON.parse((new TextDecoder().decode((await response.body?.getReader().read())?.value)));

    const array: any = dataJson.result.data_array;

    for (var i = 0; i < array.length; i++)
    {
        const arrayData: any = array[i];
        const lineItem: LineItem = {
            l_orderkey: arrayData[0],
            l_partkey: arrayData[1],
            l_suppkey: arrayData[2],
            l_linenumber: arrayData[3],
            l_quantity: arrayData[4],
            l_extendedprice: arrayData[5],
            l_discount: arrayData[6],
            l_tax: arrayData[7],
            l_returnflag: arrayData[8],
            l_linestatus: arrayData[9],
            l_shipdate: arrayData[10],
            l_commitdate: arrayData[11],
            l_receiptdate: arrayData[12],
            l_shipinstruct: arrayData[13],
            l_shipmode: arrayData[14],
            l_comment: arrayData[15]
        };
        widgets.push(lineItem);
    }

    console.log(dataJson.result.data_array)

    // TODO: Add 5 second delay, Remove after testing
    await (new Promise(r => setTimeout(r, 1000)))

    return Promise.resolve(widgets);
}

export type {LineItem as Widget};
export { getWidgets }