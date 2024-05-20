import { app, input, output, HttpRequest, HttpResponseInit, InvocationContext } from "@azure/functions";
import { BlobDownloadResponseParsed, BlobServiceClient, BlockBlobClient } from "@azure/storage-blob";

const BedrockConnectionString = process.env["BedrockConnectionString"];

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

export async function dwcDemoGetModes(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
    context.log(`dwcDemoGetModes processed request for url "${request.url}"`);
    console.log("Request:");
    console.log();
    console.log("Context:");
    console.log(context);
    console.log('\nListing blobs...');

    async function streamToText(readable: NodeJS.ReadableStream): Promise<string> {
        readable.setEncoding('utf8');
        let data = '';
        for await (const chunk of readable) {
          data += chunk;
        }
        return data;
      }

    const containerClient = BlobServiceClient.fromConnectionString(BedrockConnectionString).getContainerClient("config");

    var returnList: any = [];

    for await (const blob of containerClient.listBlobsByHierarchy("/", { prefix: "synapse_config/" + request.query.get("system") + "_active/modes/" })) {
      const tempBlockBlobClient: BlockBlobClient = containerClient.getBlockBlobClient(blob.name);
  

      const offset = 0;         // start at beginning
      const length = undefined; // read all
    
      const downloadBlockBlobResponse: BlobDownloadResponseParsed = await tempBlockBlobClient.download(offset, length);
      returnList.push(JSON.parse(await streamToText(downloadBlockBlobResponse.readableStreamBody as NodeJS.ReadableStream)));
    }

    return { jsonBody: returnList };
};

app.http('dwcDemoGetModes', {
    methods: ['GET', 'POST'],
    authLevel: 'anonymous',
    handler: dwcDemoGetModes
});

