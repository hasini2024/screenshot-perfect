import type { Language, ServiceId } from "@/lib/jansathi";
import type { TopicId } from "./workflows";

export type OfficialLink = {
  label: string;
  url: string;
};

export type DemoDataCard = {
  title: string;
  badge: string;
  rows: { label: string; value: string }[];
  note: string;
};

export type StructuredReply = {
  text: string;
  demo?: DemoDataCard;
  links?: OfficialLink[];
};

export type Stage = "service" | "state" | "need" | "answered";

export type ConversationState = {
  stage: Stage;
  service?: ServiceId;
  stateId?: string;
  topicId?: TopicId;
};