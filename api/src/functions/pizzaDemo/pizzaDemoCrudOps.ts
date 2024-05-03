import { app, input, output, HttpRequest, HttpResponseInit, InvocationContext } from "@azure/functions";

const offeringsTableInput = input.sql({
    commandText: 'select * from [dbo].[Offerings]',
    commandType: 'Text',
    connectionStringSetting: 'SqlConnectionString',
});

export async function pizzaDemoGetTable(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
    context.log(`Http function processed request for url "${request.url}"`);

    // const name = request.query.get('name') || await request.text() || 'world';

    const toDoItems = context.extraInputs.get(offeringsTableInput);

    return { jsonBody: toDoItems };
};

app.http('pizzaDemoGetTable', {
    methods: ['GET', 'POST'],
    authLevel: 'anonymous',
    extraInputs: [offeringsTableInput],
    handler: pizzaDemoGetTable
});

const offeringsTableOutput = output.sql({
    commandText: 'dbo.Offerings',
    connectionStringSetting: 'SqlConnectionString',
});


export async function pizzaDemoInsertTable(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
    context.log(`Http function processed request for url "${request.url}"`);

    // const name = request.query.get('name') || await request.text() || 'world';

    const body = await request.json();
    context.extraOutputs.set(offeringsTableOutput, body);

    return { status: 201 };
};

app.http('pizzaDemoInsertTable', {
    methods: ['POST'],
    authLevel: 'anonymous',
    extraOutputs: [offeringsTableOutput],
    handler: pizzaDemoInsertTable
});

const offeringsTableDeleteOutput = input.sql({
    commandText: 'DeleteOffering',
    commandType: 'StoredProcedure',
    parameters: '@Id={Query.id}',
    connectionStringSetting: 'SqlConnectionString',
});

export async function pizzaDemoDeleteFromTable(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
    context.log('HTTP trigger and SQL input binding function processed a request.');
    const toDoItems = context.extraInputs.get(offeringsTableInput);
    return {
        jsonBody: toDoItems,
    };
}

app.http('pizzaDemoDeleteFromTable', {
    methods: ['POST'],
    authLevel: 'anonymous',
    extraInputs: [offeringsTableDeleteOutput],
    handler: pizzaDemoDeleteFromTable,
});