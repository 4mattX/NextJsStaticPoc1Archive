import { app, input, output, HttpRequest, HttpResponseInit, InvocationContext } from "@azure/functions";

const tableListInput = input.sql({
    commandText: 'SELECT recordType FROM [dbo].[recordType] where systemRegistryID = {Query.id}',
    commandType: 'Text',
    connectionStringSetting: 'DataCommandConnectionString',
});

export async function dwcDemoGetRecordTypes(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
    context.log(`Get record types processed request for url "${request.url}"`);

    const toDoItems = context.extraInputs.get(tableListInput);

    return { jsonBody: toDoItems };
};

app.http('dwcDemoGetRecordTypes', {
    methods: ['GET', 'POST'],
    authLevel: 'anonymous',
    extraInputs: [tableListInput],
    handler: dwcDemoGetRecordTypes
});
