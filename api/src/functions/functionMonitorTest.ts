import { app, HttpRequest, HttpResponseInit, InvocationContext } from "@azure/functions";
import { ManagedIdentityApplication, ManagedIdentityIdParams, ManagedIdentityRequestParams } from "@azure/msal-node";
import { DefaultAzureCredential } from "@azure/identity";


import axios, { Method } from 'axios';

export async function functionMonitorTest(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
    console.log(`Request:`);
    console.log(request)
    console.log(`Context:`);
    console.log(context)

    // console.log("Full response:")
    // console.log(response)

    // Azure default credential

    const name = request.query.get('name') || await request.text() || 'world';
    

    // eyJ0eXAiOiJKV1QiLCJub25jZSI6IktYbmR4Y0hkTEtIdW5qaDQtSXpEa21iN2EzWnVKNll6LTJsMTRSRUhDZGsiLCJhbGciOiJSUzI1NiIsIng1dCI6IkwxS2ZLRklfam5YYndXYzIyeFp4dzFzVUhIMCIsImtpZCI6IkwxS2ZLRklfam5YYndXYzIyeFp4dzFzVUhIMCJ9.eyJhdWQiOiJodHRwczovL2dyYXBoLm1pY3Jvc29mdC5jb20iLCJpc3MiOiJodHRwczovL3N0cy53aW5kb3dzLm5ldC9iY2MxNGZlYS04NjI5LTRlNWUtOWRlZS1mZjQ0ODhkMjM2YzEvIiwiaWF0IjoxNzE2NDExNDk5LCJuYmYiOjE3MTY0MTE0OTksImV4cCI6MTcxNjQxNTU3OSwiYWNjdCI6MCwiYWNyIjoiMSIsImFpbyI6IkFWUUFxLzhXQUFBQWtYSDdoRUZvSTVZOC9PK040d0luSG01VDVXYmVnY005enlmT1B0bjBqNVN3c1B3RktweUtMRUFQV1ZSdWEyaXd6UDdPV3JTV01ZaEw0aHlZY1FJTnZtTjVoWXRlMC93WWtGMURWUzhnT2hzPSIsImFtciI6WyJwd2QiLCJtZmEiXSwiYXBwX2Rpc3BsYXluYW1lIjoiTWljcm9zb2Z0IEF6dXJlIENMSSIsImFwcGlkIjoiMDRiMDc3OTUtOGRkYi00NjFhLWJiZWUtMDJmOWUxYmY3YjQ2IiwiYXBwaWRhY3IiOiIwIiwiZmFtaWx5X25hbWUiOiJBbGxlbiIsImdpdmVuX25hbWUiOiJKYWNvYiIsImlkdHlwIjoidXNlciIsImlwYWRkciI6Ijc2LjE2NS44MC41MCIsIm5hbWUiOiJKYWNvYiBBbGxlbiIsIm9pZCI6IjliMjJlYjdkLTY4YTAtNGM3OS1iZTIwLTNjYzdjYjg3ZWVkNSIsInBsYXRmIjoiMyIsInB1aWQiOiIxMDAzMjAwMkI2ODVBM0FEIiwicmgiOiIwLkFSY0E2a19CdkNtR1hrNmQ3djlFaU5JMndRTUFBQUFBQUFBQXdBQUFBQUFBQUFBWEFMdy4iLCJzY3AiOiJBdWRpdExvZy5SZWFkLkFsbCBEaXJlY3RvcnkuQWNjZXNzQXNVc2VyLkFsbCBlbWFpbCBHcm91cC5SZWFkV3JpdGUuQWxsIG9wZW5pZCBwcm9maWxlIFVzZXIuUmVhZFdyaXRlLkFsbCIsInNpZ25pbl9zdGF0ZSI6WyJrbXNpIl0sInN1YiI6IlJVejhYLVMwUUtJSjlNbk8wUVZmNU52NWhUMzY1c3J3X0Q2SC0xeDUwUVUiLCJ0ZW5hbnRfcmVnaW9uX3Njb3BlIjoiTkEiLCJ0aWQiOiJiY2MxNGZlYS04NjI5LTRlNWUtOWRlZS1mZjQ0ODhkMjM2YzEiLCJ1bmlxdWVfbmFtZSI6ImphY29iQGNsZXZlbGFuYWx5dGljcy5jb20iLCJ1cG4iOiJqYWNvYkBjbGV2ZWxhbmFseXRpY3MuY29tIiwidXRpIjoidlVkQXdLOVBLVUtsV3RfSm1kOHNBQSIsInZlciI6IjEuMCIsIndpZHMiOlsiNjJlOTAzOTQtNjlmNS00MjM3LTkxOTAtMDEyMTc3MTQ1ZTEwIiwiYjc5ZmJmNGQtM2VmOS00Njg5LTgxNDMtNzZiMTk0ZTg1NTA5Il0sInhtc19zdCI6eyJzdWIiOiJvTUdhWEJ6WVlRZC0wMTdqaHpKMURGTlFZZVhoaHgxaE13d0pDdWxoWlprIn0sInhtc190Y2R0IjoxNDU5NjI5Mzk2fQ.aSPswm16GJ3xq40a8EjdYdArslJNTrV3fDb__-uj76L_CV5r3OJoMUpFKIk6udQONn6s0mcTzbCLn9_q0eTRYLwOohrG2DGrqv_pdPy6tAlytJac13eHqlDEh_LSWOsd8iTQaPupstbyHtO1Ela0GqXsctVc9SX36MIY-jyRsYKZpOEJkS79b4kbtyMX7coCYe_hF9P1hrvMRx2M3xvKTMnFxbHmsnlDw1nB2TxzH8WdFCwQokK8JLIb5ZzDXj8ylTkw8aq6ZLZ4YEd3T23rYPGkJu6MFfOZkmbMy48WSbCaSh87dGzUfZTiWOkSbux0BfuCSCCw52dvz_pcXoe7Bg

    //const url = "https://durablefunctionappbase-monitor.azurewebsites.net/durable-functions-monitor/a/p/i/--DFDurableFunctionAppBase/orchestrations('7d10606a-a3db-4127-adf3-de0945be526d')/history?$top=200&$skip=0?code=8fPrMri5ISyim0SGObhMK2hbt4mLdrqcC9obi0_beK7dAzFugnuNPQ==";

    const credential = new DefaultAzureCredential();
    
    console.log("Credential:");
    const token: any = await credential.getToken("api://03309f8f-b6cb-4a57-aa0a-80e8f11d4906/.default");
    console.log(token);

    const headers: any = {'x-dfm-xsrf-token': "abc",
        "Cookie": "x-dfm-xsrf-token=abc",
        'Authorization': "Bearer " + token.token,
        "UserAgent": "DurableFunctionsMonitorIsolated-Standalone"};

    console.log("Headers:")
    console.log(headers);

    const url = "https://durablefunctionappbase-monitor.azurewebsites.net/a/p/i/--DFDurableFunctionAppBase/about"



    const response = await fetch(url, {method: "GET", headers: headers});

        // const response = await fetch(url,
    // {method: "GET", headers: headers});
    //console.log(response);

    // const response = await axios.request({
    //     url: url,
    //     method: "GET", headers: headers
    // });
    console.log(response);


    return { jsonBody: response.json() };
};

app.http('functionMonitorTest', {
    methods: ['GET', 'POST'],
    authLevel: 'anonymous',
    handler: functionMonitorTest
});


export async function getFuncRuns(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {

    // return { body: `[
    //     {
    //       "entityType": "Orchestration",
    //       "entityId": null,
    //       "duration": 16424.0,
    //       "lastEvent": "",
    //       "parentInstanceId": "",
    //       "name": "Orchestrate",
    //       "instanceId": "6ee54f0a-dc3c-46c5-9d6b-79b0e72b7e3f",
    //       "createdTime": "2024-05-10T21:21:19Z",
    //       "lastUpdatedTime": "2024-05-10T21:21:35Z",
    //       "input": null,
    //       "output": [
    //         "SonarDataSet",
    //         "NetSuiteDataSet",
    //         "SonarNetSuiteDataDiff",
    //         "MadeJournalEntryIntoNetSuite"
    //       ],
    //       "runtimeStatus": "Completed",
    //       "customStatus": null,
    //       "history": null
    //     },
    //     {
    //       "entityType": "Orchestration",
    //       "entityId": null,
    //       "duration": 15478.0,
    //       "lastEvent": "",
    //       "parentInstanceId": "",
    //       "name": "Orchestrate",
    //       "instanceId": "751e6f30-7b10-4d33-8e2c-fd30a2784c0c",
    //       "createdTime": "2024-05-10T21:25:25Z",
    //       "lastUpdatedTime": "2024-05-10T21:25:40Z",
    //       "input": null,
    //       "output": [
    //         "SonarDataSet",
    //         "NetSuiteDataSet",
    //         "SonarNetSuiteDataDiff",
    //         "MadeJournalEntryIntoNetSuite"
    //       ],
    //       "runtimeStatus": "Completed",
    //       "customStatus": null,
    //       "history": null
    //     },
    //     {
    //       "entityType": "Orchestration",
    //       "entityId": null,
    //       "duration": 58418.0,
    //       "lastEvent": "",
    //       "parentInstanceId": "",
    //       "name": "Orchestrate",
    //       "instanceId": "7d10606a-a3db-4127-adf3-de0945be526d",
    //       "createdTime": "2024-05-15T20:06:47Z",
    //       "lastUpdatedTime": "2024-05-15T20:07:46Z",
    //       "input": null,
    //       "output": [
    //         "SonarDataSet",
    //         "NetSuiteDataSet",
    //         "SonarNetSuiteDataDiff",
    //         "MadeJournalEntryIntoNetSuite"
    //       ],
    //       "runtimeStatus": "Completed",
    //       "customStatus": null,
    //       "history": null
    //     },
    //     {
    //       "entityType": "DurableEntity",
    //       "entityId": {
    //         "name": "orchestrationcoordinatorentity",
    //         "key": "f0ade670-8e16-4c47-a020-f7c0510d344c"
    //       },
    //       "duration": 0.0,
    //       "lastEvent": "",
    //       "parentInstanceId": "",
    //       "name": "@orchestrationcoordinatorentity@f0ade670-8e16-4c47-a020-f7c0510d344c",
    //       "instanceId": "@orchestrationcoordinatorentity@f0ade670-8e16-4c47-a020-f7c0510d344c",
    //       "createdTime": "2024-05-15T20:07:58Z",
    //       "lastUpdatedTime": "2024-05-15T20:07:58Z",
    //       "input": {
    //         "sorter": {
    //           "ReceivedFromInstance": {
    //             "7d10606a-a3db-4127-adf3-de0945be526d": {
    //               "Last": "2024-05-15T20:07:46.314835Z",
    //               "ExecutionId": "087173691c6d47a4a0892bc2ecc1b24c"
    //             }
    //           },
    //           "ReceiveHorizon": "2024-05-15T19:37:46.314835Z"
    //         }
    //       },
    //       "output": null,
    //       "runtimeStatus": "Running",
    //       "customStatus": {},
    //       "history": null
    //     },
    //     {
    //       "entityType": "Orchestration",
    //       "entityId": null,
    //       "duration": 84669.0,
    //       "lastEvent": "",
    //       "parentInstanceId": "",
    //       "name": "Orchestrate",
    //       "instanceId": "bd0094bc-2872-4a7d-93e6-43b603a79e0d",
    //       "createdTime": "2024-05-10T21:17:56Z",
    //       "lastUpdatedTime": "2024-05-10T21:19:20Z",
    //       "input": null,
    //       "output": [
    //         "SonarDataSet",
    //         "NetSuiteDataSet",
    //         "SonarNetSuiteDataDiff",
    //         "MadeJournalEntryIntoNetSuite"
    //       ],
    //       "runtimeStatus": "Completed",
    //       "customStatus": null,
    //       "history": null
    //     }
    //   ]` };

    // console.log("Full response:")
    // console.log(response)

    // Azure default credential
    

    // eyJ0eXAiOiJKV1QiLCJub25jZSI6IktYbmR4Y0hkTEtIdW5qaDQtSXpEa21iN2EzWnVKNll6LTJsMTRSRUhDZGsiLCJhbGciOiJSUzI1NiIsIng1dCI6IkwxS2ZLRklfam5YYndXYzIyeFp4dzFzVUhIMCIsImtpZCI6IkwxS2ZLRklfam5YYndXYzIyeFp4dzFzVUhIMCJ9.eyJhdWQiOiJodHRwczovL2dyYXBoLm1pY3Jvc29mdC5jb20iLCJpc3MiOiJodHRwczovL3N0cy53aW5kb3dzLm5ldC9iY2MxNGZlYS04NjI5LTRlNWUtOWRlZS1mZjQ0ODhkMjM2YzEvIiwiaWF0IjoxNzE2NDExNDk5LCJuYmYiOjE3MTY0MTE0OTksImV4cCI6MTcxNjQxNTU3OSwiYWNjdCI6MCwiYWNyIjoiMSIsImFpbyI6IkFWUUFxLzhXQUFBQWtYSDdoRUZvSTVZOC9PK040d0luSG01VDVXYmVnY005enlmT1B0bjBqNVN3c1B3RktweUtMRUFQV1ZSdWEyaXd6UDdPV3JTV01ZaEw0aHlZY1FJTnZtTjVoWXRlMC93WWtGMURWUzhnT2hzPSIsImFtciI6WyJwd2QiLCJtZmEiXSwiYXBwX2Rpc3BsYXluYW1lIjoiTWljcm9zb2Z0IEF6dXJlIENMSSIsImFwcGlkIjoiMDRiMDc3OTUtOGRkYi00NjFhLWJiZWUtMDJmOWUxYmY3YjQ2IiwiYXBwaWRhY3IiOiIwIiwiZmFtaWx5X25hbWUiOiJBbGxlbiIsImdpdmVuX25hbWUiOiJKYWNvYiIsImlkdHlwIjoidXNlciIsImlwYWRkciI6Ijc2LjE2NS44MC41MCIsIm5hbWUiOiJKYWNvYiBBbGxlbiIsIm9pZCI6IjliMjJlYjdkLTY4YTAtNGM3OS1iZTIwLTNjYzdjYjg3ZWVkNSIsInBsYXRmIjoiMyIsInB1aWQiOiIxMDAzMjAwMkI2ODVBM0FEIiwicmgiOiIwLkFSY0E2a19CdkNtR1hrNmQ3djlFaU5JMndRTUFBQUFBQUFBQXdBQUFBQUFBQUFBWEFMdy4iLCJzY3AiOiJBdWRpdExvZy5SZWFkLkFsbCBEaXJlY3RvcnkuQWNjZXNzQXNVc2VyLkFsbCBlbWFpbCBHcm91cC5SZWFkV3JpdGUuQWxsIG9wZW5pZCBwcm9maWxlIFVzZXIuUmVhZFdyaXRlLkFsbCIsInNpZ25pbl9zdGF0ZSI6WyJrbXNpIl0sInN1YiI6IlJVejhYLVMwUUtJSjlNbk8wUVZmNU52NWhUMzY1c3J3X0Q2SC0xeDUwUVUiLCJ0ZW5hbnRfcmVnaW9uX3Njb3BlIjoiTkEiLCJ0aWQiOiJiY2MxNGZlYS04NjI5LTRlNWUtOWRlZS1mZjQ0ODhkMjM2YzEiLCJ1bmlxdWVfbmFtZSI6ImphY29iQGNsZXZlbGFuYWx5dGljcy5jb20iLCJ1cG4iOiJqYWNvYkBjbGV2ZWxhbmFseXRpY3MuY29tIiwidXRpIjoidlVkQXdLOVBLVUtsV3RfSm1kOHNBQSIsInZlciI6IjEuMCIsIndpZHMiOlsiNjJlOTAzOTQtNjlmNS00MjM3LTkxOTAtMDEyMTc3MTQ1ZTEwIiwiYjc5ZmJmNGQtM2VmOS00Njg5LTgxNDMtNzZiMTk0ZTg1NTA5Il0sInhtc19zdCI6eyJzdWIiOiJvTUdhWEJ6WVlRZC0wMTdqaHpKMURGTlFZZVhoaHgxaE13d0pDdWxoWlprIn0sInhtc190Y2R0IjoxNDU5NjI5Mzk2fQ.aSPswm16GJ3xq40a8EjdYdArslJNTrV3fDb__-uj76L_CV5r3OJoMUpFKIk6udQONn6s0mcTzbCLn9_q0eTRYLwOohrG2DGrqv_pdPy6tAlytJac13eHqlDEh_LSWOsd8iTQaPupstbyHtO1Ela0GqXsctVc9SX36MIY-jyRsYKZpOEJkS79b4kbtyMX7coCYe_hF9P1hrvMRx2M3xvKTMnFxbHmsnlDw1nB2TxzH8WdFCwQokK8JLIb5ZzDXj8ylTkw8aq6ZLZ4YEd3T23rYPGkJu6MFfOZkmbMy48WSbCaSh87dGzUfZTiWOkSbux0BfuCSCCw52dvz_pcXoe7Bg

    //const url = "https://durablefunctionappbase-monitor.azurewebsites.net/durable-functions-monitor/a/p/i/--DFDurableFunctionAppBase/orchestrations('7d10606a-a3db-4127-adf3-de0945be526d')/history?$top=200&$skip=0?code=8fPrMri5ISyim0SGObhMK2hbt4mLdrqcC9obi0_beK7dAzFugnuNPQ==";

    const credential = new DefaultAzureCredential();
    
    console.log("Credential:");
    const token: any = await credential.getToken("api://03309f8f-b6cb-4a57-aa0a-80e8f11d4906/.default");
    console.log(token);

    const headers: any = {'x-dfm-xsrf-token': "abc",
        "Cookie": "x-dfm-xsrf-token=abc",
        'Authorization': "Bearer " + token.token,
        "UserAgent": "DurableFunctionsMonitorIsolated-Standalone"};

    const url = "https://durablefunctionappbase-monitor.azurewebsites.net/a/p/i/--DFDurableFunctionAppBase/orchestrations?$top=50&$filter=createdTime%20ge%20%272024-05-05T17:45:08.173Z%27%20and%20createdTime%20le%20%272024-06-04T17:45:08.173Z%27&$skip=0"



    const response = await fetch(url, {method: "GET", headers: headers});


    return { jsonBody: response.json() };
};

app.http('getFuncRuns', {
    methods: ['GET', 'POST'],
    authLevel: 'anonymous',
    handler: getFuncRuns
});