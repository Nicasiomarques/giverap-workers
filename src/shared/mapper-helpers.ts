import { SuiEvent } from "../adapters/sui-events/sui-events.types";

export type Raw<T> = { pos0: T };
export type WithUnique<T> = T & UniqueProps;

export type UniqueProps = SuiEvent["metadata"]["id"];

export const mapUniqueProps = ({
  metadata: {
    id: { txDigest, eventSeq },
  },
}: SuiEvent<any>): UniqueProps => ({
  txDigest,
  eventSeq,
});

export const defaultEventWrapper = <
  T extends { lst?: { name: string } },
  R = T,
>(
  event: SuiEvent<Raw<T>>,
  mapper?: (pos0: T) => R,
): R & UniqueProps => {
  const mappedData = mapper ? mapper(event.pos0) : (event.pos0 as unknown as R);

  return {
    ...mappedData,
    ...mapUniqueProps(event),
    ...(event.pos0?.lst ? { lst: event.pos0.lst.name } : {}),
  };
};

export const defaultMapper = <T>(event: SuiEvent<Raw<T>>): T & UniqueProps =>
  defaultEventWrapper(event);
