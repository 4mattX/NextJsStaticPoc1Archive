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
    (input: string) : Promise<{rows: LineItem[], rowCount: number}>
}

const getWidgets: GetWidgets = async (input: string) => {
    const inStr = JSON.parse(input);

    //pageIndex: pagination.pageIndex, pageSize: pagination.pageSize

    const page = inStr.pageIndex;
    const pageSize = inStr.pageSize;

    console.log("Page value set");
    console.log(page);

    // TODO: Temp - stubbing out call
    let widgets: LineItem[] = [];

    const response = await fetch('/api/GetDbxDataRewrite', 
        {method: "POST", body: JSON.stringify({"row_limit": pageSize, "offset_value": page * pageSize})}
    );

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

    const tableSizeRequest = await fetch('/api/GetDbxDataCount', {method: "POST"});

    const sizeJson = JSON.parse((new TextDecoder().decode((await tableSizeRequest.body?.getReader().read())?.value)));
    const rowCount = sizeJson.result.data_array[0][0];

    return Promise.resolve({rows: widgets, rowCount: rowCount});
}

export type {LineItem as Widget};
export { getWidgets }