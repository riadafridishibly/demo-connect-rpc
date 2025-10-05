import { createClient } from "@connectrpc/connect";
import { GreetService } from "./lib/gen/greet/v1/greet_pb";
import { createConnectTransport } from "@connectrpc/connect-web";

const transport = createConnectTransport({
	baseUrl: "http://localhost:8080"
});

const client = createClient(GreetService, transport)

console.log(await client.greet({ name: 'Jon Doe' }))
