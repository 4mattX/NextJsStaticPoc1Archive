import { app, HttpRequest, HttpResponseInit, InvocationContext } from "@azure/functions";
import { ManagedIdentityApplication, ManagedIdentityIdParams, ManagedIdentityRequestParams } from "@azure/msal-node";
import { DefaultAzureCredential } from "@azure/identity";

export async function functionMonitorTest(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
  console.log(`Request:`);
  console.log(request)
  console.log(`Context:`);
  console.log(context)

  const name = request.query.get('name') || await request.text() || 'world';

  const credential = new DefaultAzureCredential();
  const token: any = await credential.getToken("api://03309f8f-b6cb-4a57-aa0a-80e8f11d4906/.default");

  const headers: any = {
    'x-dfm-xsrf-token': "abc",
    "Cookie": "x-dfm-xsrf-token=abc",
    'Authorization': "Bearer " + token.token,
    "UserAgent": "DurableFunctionsMonitorIsolated-Standalone"
  };

  const url = "https://durablefunctionappbase-monitor.azurewebsites.net/a/p/i/--DFDurableFunctionAppBase/about"

  const response = await fetch(url, { method: "GET", headers: headers });


  return { body: `Hello, ${name}!` };
};

app.http('functionMonitorTest', {
  methods: ['GET', 'POST'],
  authLevel: 'anonymous',
  handler: functionMonitorTest
});

async function getFuncMonitorHeaders(): Promise<any> {
  const credential = new DefaultAzureCredential();

  const token: any = await credential.getToken("api://03309f8f-b6cb-4a57-aa0a-80e8f11d4906/.default");

  const headers: any = {
    'x-dfm-xsrf-token': "abc",
    "Cookie": "x-dfm-xsrf-token=abc",
    'Authorization': "Bearer " + token.token,
    "UserAgent": "DurableFunctionsMonitorIsolated-Standalone"
  };

  return headers;
}

function parseAndValidateFiltersInput(filtersParam: string): string[] {
  const allowedValues = ["Completed", "Running", "Failed", "Terminated", "ContinuedAsNew", "Canceled"];

  let array: string[] = JSON.parse(filtersParam);
  const allValuesAllowed = array.every(value => allowedValues.includes(value));
  if (!allValuesAllowed) {
    throw new Error("Values provided are not accepted by DFM!")
  }
  return [...new Set(array)];
}

function getFilterString(filtersList: string[]): string {
  let filterStr = "";
  for (let index = 0; index < filtersList.length; index++) {
    if (index != 0) {
      filterStr += ",";
    }
    filterStr += `%27${filtersList[index]}%27`
  }

  return filterStr;
}


export async function getFuncRuns(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {

  const filtersParam = request.query.get('filters');
  const startDateParam = request.query.get('startdate');
  const endDateParam = request.query.get('enddate');

  let url = "https://durablefunctionappbase-monitor.azurewebsites.net/a/p/i/--DFDurableFunctionAppBase/orchestrations"

  const defaultFiltersString = getFilterString(["Completed", "Running", "Failed", "Terminated", "ContinuedAsNew", "Canceled"]);
  let optionsString = `?$filter=runtimeStatus%20in%20(${defaultFiltersString})`;
  if (filtersParam != null) {
    try {
      const array = parseAndValidateFiltersInput(filtersParam);

      const filterStr = getFilterString(array);

      if (filterStr !== "") {
        optionsString = `?$filter=runtimeStatus%20in%20(${filterStr})`
      }
    } catch (e: any) {
      console.log(`Error parsing user input, assuming no filters... ${e}`);
    }
  }
  if (startDateParam != null) {
    optionsString += `%20and%20createdTime%20ge%20%27${startDateParam}%27`
  }
  if (endDateParam != null) {
    optionsString += `%20and%20createdTime%20le%20%27${endDateParam}%27`
  }

  url += optionsString;

  const response = await fetch(url, { method: "GET", headers: await getFuncMonitorHeaders() });

  try {
    const jsonReponse = await response.json();
    return { jsonBody: jsonReponse };
  } catch (e: any) {
    return { jsonBody: {} }
  }
};

app.http('getFuncRuns', {
  methods: ['GET', 'POST'],
  authLevel: 'anonymous',
  handler: getFuncRuns
});

export async function getHistory(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {

  const instanceID = request.query.get('instance');

  const url = `https://durablefunctionappbase-monitor.azurewebsites.net/a/p/i/--DFDurableFunctionAppBase/orchestrations('${instanceID}')/history?$skip=0&$filter=EventType%20in%20(%27ExecutionStarted%27,%27ExecutionCompleted%27,%27ExecutionFailed%27,%27ExecutionTerminated%27,%27TaskCompleted%27,%27TaskFailed%27)`

  const response = await fetch(url, { method: "GET", headers: await getFuncMonitorHeaders() });

  return { jsonBody: await response.json() };
};

app.http('getHistory', {
  methods: ['GET', 'POST'],
  authLevel: 'anonymous',
  handler: getHistory
});

export async function getDetails(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {

  const instanceID = request.query.get('instance');

  const url = `https://durablefunctionappbase-monitor.azurewebsites.net/a/p/i/--DFDurableFunctionAppBase/orchestrations('${instanceID}')`

  const response = await fetch(url, { method: "GET", headers: await getFuncMonitorHeaders() });

  return { jsonBody: await response.json() };
};

app.http('getDetails', {
  methods: ['GET', 'POST'],
  authLevel: 'anonymous',
  handler: getDetails
});