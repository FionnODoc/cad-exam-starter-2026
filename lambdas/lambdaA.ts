/* eslint-disable import/extensions, import/no-absolute-path */
import { SNSHandler } from "aws-lambda";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { DBEventItem, Event, EventType, VenueType } from "../shared/types";
import { createDDbDocClient } from "../shared/db";

const ddbDocClient = createDDbDocClient();

export const handler: SNSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));
  const message: Event = JSON.parse(event.Records[0].Sns.Message);
  const venueType =
    event.Records[0].Sns.MessageAttributes.venue_type.Value.toString() as VenueType;
  const eventType =
    event.Records[0].Sns.MessageAttributes.event_type.Value.toString() as EventType;

  // Q3 
  if (eventType === "Sport" && venueType === "Theatre") {
    throw new Error(`Invalid event ${message.id}: Sport event in a Theatre`);
  }

    if (eventType === "Sport" && venueType === "Theatre") {
    throw new Error(`Invalid event ${message.id}: Sport event in a Theatre`);
  }
  
  const eventItem: DBEventItem = {
    ...message,
    venueType: venueType,
    eventType: eventType,
    ticketsSold: 0,
  };
  await ddbDocClient.send(
    new PutCommand({
      TableName: process.env.TABLE_NAME,
      Item: eventItem,
    })
  );
};