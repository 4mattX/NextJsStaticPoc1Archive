import { app, input, output, HttpRequest, HttpResponseInit, InvocationContext } from "@azure/functions";

const sqlInput = input.sql({
    commandText: 'select * from [dbo].[Offerings]',
    commandType: 'Text',
    connectionStringSetting: 'SqlConnectionString',
});

export async function getTable(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
    context.log(`Http function processed request for url "${request.url}"`);

    // const name = request.query.get('name') || await request.text() || 'world';

    const toDoItems = context.extraInputs.get(sqlInput);

    return { jsonBody: toDoItems };
};

app.http('getTable', {
    methods: ['GET', 'POST'],
    authLevel: 'anonymous',
    extraInputs: [sqlInput],
    handler: getTable
});

const sqlOutput = output.sql({
    commandText: 'dbo.Offerings',
    connectionStringSetting: 'SqlConnectionString',
});


export async function insertTable(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
    context.log(`Http function processed request for url "${request.url}"`);

    // const name = request.query.get('name') || await request.text() || 'world';

    const body = await request.json();
    context.extraOutputs.set(sqlOutput, body);

    return { status: 201 };
};

app.http('insertTable', {
    methods: ['POST'],
    authLevel: 'anonymous',
    extraOutputs: [sqlOutput],
    handler: insertTable
});

const sqlDeleteInput = input.sql({
    commandText: 'DeleteOffering',
    commandType: 'StoredProcedure',
    parameters: '@Id={Query.id}',
    connectionStringSetting: 'SqlConnectionString',
});

export async function deleteFromTable(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
    context.log('HTTP trigger and SQL input binding function processed a request.');
    const toDoItems = context.extraInputs.get(sqlInput);
    return {
        jsonBody: toDoItems,
    };
}

app.http('deleteFromTable', {
    methods: ['POST'],
    authLevel: 'anonymous',
    extraInputs: [sqlDeleteInput],
    handler: deleteFromTable,
});