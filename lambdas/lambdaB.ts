import { SQSHandler } from "aws-lambda";

export const handler: SQSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));
  for (const record of event.Records) {
    const recordBody = JSON.parse(record.body); // Parses the SQS message (failed invocation record)
    const snsMessage = recordBody.requestPayload.Records[0].Sns; //  original SNS message
    console.log("Rejected event: ", snsMessage.Message);
    console.log("Attributes:", JSON.stringify(snsMessage.MessageAttributes));
    console.log("Reason: ", recordBody.responsePayload.errorMessage);
  }

  
};