export interface StartSuperAdminTransfer {
  new_admin: string;
  start: number;
}

export interface FinishSuperAdminTransfer {
  address: string;
}

export interface NewAdmin {
  address: string;
}

export interface RevokeAdmin {
  address: string;
}

export interface NewLST {
  lst: string;
  inner_state: string;
  state: string;
  metadata: string;
  wal_epoch: number;
}

export interface Mint {
  wal_value: string;
  lst_value: string;
  fee: string;
  protocol_fee: string;
  node_id: string;
  lst: string;
  wal_epoch: number;
}

export interface MintAfterVotesFinished {
  wal_value: string;
  fee: string;
  protocol_fee: string;
  node_id: string;
  lst: string;
  wal_epoch: number;
  activation_epoch: number;
}

export interface BurnBlizzardStakeNFT {
  node_id: string;
  lst: string;
  wal_epoch: number;
  activation_epoch: number;
  wal_value: string;
  lst_value: string;
}

export interface BurnLst {
  lst: string;
  wal_value: string;
  lst_value: string;
  fee: string;
  protocol_fee: string;
  wal_epoch: number;
}

export interface Transmute {
  from_lst: string;
  to_lst: string;
  from_value: string;
  to_value: string;
  wal_value: string;
  wal_epoch: number;
  fee: string;
  protocol_fee: string;
}

export interface Pause {
  typeName: string;
  value: string;
}

export interface Unpause {
  typeName: string;
  value: string;
}

export interface NewFee {
  lst: string;
  mint: string;
  burn: string;
  transmute: string;
  protocol: string;
  wal_epoch: number;
}

export interface AddNode {
  node_id: string;
  lst: string;
  wal_epoch: number;
}

export interface RemoveNode {
  node_id: string;
  lst: string;
  wal_epoch: number;
}

export interface SyncExchangeRate {
  lst: string;
  wal_epoch: number;
  total_wal_value: string;
  lst_value: string;
}

export interface StakedWalAdded {
  node_id: string;
  lst: string;
  staked_wal: string;
  activation_epoch: number;
  value: string;
  idx: string;
  wal_epoch: number;
  joined: boolean;
}

export interface StakedWalRemoved {
  node_id: string;
  lst: string;
  staked_wal: string;
  activation_epoch: number;
  split: boolean;
  principal: string;
  total_wal_value: string;
  wal_epoch: number;
}

export type TBlizzardEvent =
  | StartSuperAdminTransfer
  | FinishSuperAdminTransfer
  | NewAdmin
  | RevokeAdmin
  | NewLST
  | Mint
  | MintAfterVotesFinished
  | BurnBlizzardStakeNFT
  | BurnLst
  | Transmute
  | Pause
  | Unpause
  | NewFee
  | AddNode
  | RemoveNode
  | SyncExchangeRate
  | StakedWalAdded
  | StakedWalRemoved;
