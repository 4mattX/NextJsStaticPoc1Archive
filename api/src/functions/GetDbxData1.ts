import { app, HttpRequest, HttpResponseInit, InvocationContext } from "@azure/functions";

export async function GetDbxData1(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
    context.log(`Get databricks command processed request for url "${request.url}"`);

    const DATABRICKS_HOST = "adb-3839994815645190.10.azuredatabricks.net";
    const DATABRICKS_TOKEN = "dapia561e6afa2414814b3a37faa056d6fab-3";
    const DATABRICKS_SQL_WAREHOUSE_ID = "568a9f0d86a6ce7f";

    const url = `https://${DATABRICKS_HOST}/api/2.0/sql/statements/`;

    const data = {
    warehouse_id: DATABRICKS_SQL_WAREHOUSE_ID,
    catalog: "samples",
    schema: "tpch",
    statement: "SELECT * from lineitem LIMIT 100"
    };

    const headers = {
    Authorization: `Bearer ${DATABRICKS_TOKEN}`,
    "Content-Type": "application/json"
    };

    try {
        const response = await fetch(url, {
          method: "POST",
          headers: headers,
          body: JSON.stringify(data)
        });
    
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
    
        const responseData = await response.json();
        return { body: JSON.stringify(responseData) };
      } catch (error) {
        console.error("Error:", error);
        throw error;
      }
};

app.http('GetDbxData1', {
    methods: ['GET', 'POST'],
    authLevel: 'anonymous',
    handler: GetDbxData1
});


export async function GetDbxDataRewrite(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
    context.log(`Get databricks command processed request for url "${request.url}"`);

    const DATABRICKS_HOST = "adb-3839994815645190.10.azuredatabricks.net";
    const DATABRICKS_TOKEN = "dapia561e6afa2414814b3a37faa056d6fab-3";
    const DATABRICKS_SQL_WAREHOUSE_ID = "568a9f0d86a6ce7f";

    const url = `https://${DATABRICKS_HOST}/api/2.0/sql/statements/`;

    const body: any = await request.json();

    const data = {
    warehouse_id: DATABRICKS_SQL_WAREHOUSE_ID,
    catalog: "samples",
    schema: "tpch",
    statement: "SELECT * from samples.tpch.lineitem ORDER BY l_orderkey LIMIT :row_limit OFFSET :offset_value",
    "parameters": [
        { "name": "row_limit", "value": Number(body.row_limit), "type": "INT" },
        { "name": "offset_value", "value": Number(body.offset_value), "type": "INT" }
        // { "name": "row_limit", "value": 10, "type": "INT" },
        // { "name": "offset_value", "value": 10, "type": "INT" }
      ]
    };

    const headers = {
    Authorization: `Bearer ${DATABRICKS_TOKEN}`,
    "Content-Type": "application/json"
    };

    try {
        const response = await fetch(url, {
          method: "POST",
          headers: headers,
          body: JSON.stringify(data)
        });
    
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
    
        const responseData = await response.json();
        return { body: JSON.stringify(responseData) };
      } catch (error) {
        console.error("Error:", error);
        throw error;
      }
};

app.http('GetDbxDataRewrite', {
    methods: ['GET', 'POST'],
    authLevel: 'anonymous',
    handler: GetDbxDataRewrite
});


export async function GetDbxDataCount(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
    context.log(`Get databricks command processed request for url "${request.url}"`);

    const DATABRICKS_HOST = "adb-3839994815645190.10.azuredatabricks.net";
    const DATABRICKS_TOKEN = "dapia561e6afa2414814b3a37faa056d6fab-3";
    const DATABRICKS_SQL_WAREHOUSE_ID = "568a9f0d86a6ce7f";

    const url = `https://${DATABRICKS_HOST}/api/2.0/sql/statements/`;

    const data = {
    warehouse_id: DATABRICKS_SQL_WAREHOUSE_ID,
    catalog: "samples",
    schema: "tpch",
    statement: "SELECT count(*) from samples.tpch.lineitem"
    };

    const headers = {
    Authorization: `Bearer ${DATABRICKS_TOKEN}`,
    "Content-Type": "application/json"
    };

    try {
        const response = await fetch(url, {
          method: "POST",
          headers: headers,
          body: JSON.stringify(data)
        });
    
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
    
        const responseData = await response.json();
        return { body: JSON.stringify(responseData) };
      } catch (error) {
        console.error("Error:", error);
        throw error;
      }
};

app.http('GetDbxDataCount', {
    methods: ['GET', 'POST'],
    authLevel: 'anonymous',
    handler: GetDbxDataCount
});