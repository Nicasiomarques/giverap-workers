import { normalizeStructTag } from "@mysten/sui/utils";

import { SuiEvent } from "../adapters/sui-events/sui-events.types";

export type Raw<T> = { pos0: T };
export type RawLST<T> = Raw<Omit<T, "lst"> & { lst: { name: string } }>;
export type UniqueProps = SuiEvent["metadata"]["id"];
export type WithUnique<T> = T & UniqueProps;
export type Typename = { name: string };

export const mapUniqueProps = ({
  metadata: {
    id: { txDigest, eventSeq },
  },
}: SuiEvent<any>): UniqueProps => ({ txDigest, eventSeq });

export const unwrapType = <T>({ pos0 }: Raw<T>) => pos0;

export const getAndNormalizeTypeName = (typename: Typename) =>
  normalizeStructTag(typename.name);

export const defaultMapper = <T, R = T>(
  event: SuiEvent<Raw<T>>,
  mapper?: (pos0: T) => R,
): R & UniqueProps => {
  const mappedData = mapper
    ? mapper(unwrapType(event))
    : (event.pos0 as unknown as R);

  return {
    ...mappedData,
    ...mapUniqueProps(event),
  };
};
