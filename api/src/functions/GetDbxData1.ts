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


// export async function GetDbxDataCount1(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
//     context.log(`Get databricks command processed request for url "${request.url}"`);

//     const DATABRICKS_HOST = "adb-3839994815645190.10.azuredatabricks.net";
//     const DATABRICKS_TOKEN = "dapia561e6afa2414814b3a37faa056d6fab-3";
//     const DATABRICKS_SQL_WAREHOUSE_ID = "568a9f0d86a6ce7f";

//     const url = `https://${DATABRICKS_HOST}/api/2.0/sql/statements/`;

//     const data = {
//     warehouse_id: DATABRICKS_SQL_WAREHOUSE_ID,
//     catalog: "samples",
//     schema: "tpch",
//     statement: "SELECT * from lineitem LIMIT 100"
//     };

//     const headers = {
//     Authorization: `Bearer ${DATABRICKS_TOKEN}`,
//     "Content-Type": "application/json"
//     };

//     try {
//         const response = await fetch(url, {
//           method: "POST",
//           headers: headers,
//           body: JSON.stringify(data)
//         });
    
//         if (!response.ok) {
//           throw new Error(`HTTP error! Status: ${response.status}`);
//         }
    
//         const responseData = await response.json();
//         return { body: JSON.stringify(responseData) };
//       } catch (error) {
//         console.error("Error:", error);
//         throw error;
//       }
// };

// app.http('GetDbxData1', {
//     methods: ['GET', 'POST'],
//     authLevel: 'anonymous',
//     handler: GetDbxData1
// });