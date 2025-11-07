import { normalizeStructTag } from "@mysten/sui/utils";

import { SuiEvent } from "../adapters/sui-events/sui-events.types";

export type Raw<T> = { parsedJson: T };
export type RawLST<T> = Raw<Omit<T, "lst"> & { lst: { name: string } }>;

export type UniqueProps = {
  txDigest: string;
  eventSeq: string;
  sender: string;
  timestampMs: number;
  type: string;
  bcs: string;
};

export type WithUnique<T> = T & UniqueProps;
export type Typename = { name: string };

export const mapUniqueProps = ({
  metadata: { id, sender, timestampMs, type, bcs },
}: SuiEvent<any>): UniqueProps => ({ ...id, sender, timestampMs, type, bcs });

export const unwrapType = <T>({ parsedJson }: Raw<T>) => parsedJson;

export const getAndNormalizeTypeName = (typename: Typename) =>
  normalizeStructTag(typename.name);

export const defaultMapper = <T, R = T>(
  event: SuiEvent<Raw<T>>,
  mapper?: (parsedJson: T) => R,
): R & UniqueProps => {
  const mappedData = mapper
    ? mapper(unwrapType(event))
    : (event.parsedJson as unknown as R);

  return {
    ...mappedData,
    ...mapUniqueProps(event),
  };
};
