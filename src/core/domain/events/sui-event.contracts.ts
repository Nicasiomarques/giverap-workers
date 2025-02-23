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
  wal_value: number;
  lst_value: number;
  fee: number;
  protocol_fee: number;
  node_id: string;
  lst: string;
  wal_epoch: number;
}

export interface MintAfterVotesFinished {
  wal_value: number;
  fee: number;
  protocol_fee: number;
  node_id: string;
  lst: string;
  wal_epoch: number;
  activation_epoch: number;
  nft_id: string;
}

export interface BurnTuskrStakeNFT {
  node_id: string;
  lst: string;
  wal_epoch: number;
  activation_epoch: number;
  wal_value: number;
  lst_value: number;
  nft_id: string;
}

export interface BurnLst {
  lst: string;
  wal_value: number;
  lst_value: number;
  fee: number;
  protocol_fee: number;
  wal_epoch: number;
}

export interface Transmute {
  from_lst: string;
  to_lst: string;
  from_value: number;
  to_value: number;
  wal_value: number;
  wal_epoch: number;
  fee: number;
  protocol_fee: number;
}

export interface Pause {
  typeName: string;
  value: number;
}

export interface Unpause {
  typeName: string;
  value: number;
}

export interface NewFee {
  lst: string;
  mint: number;
  burn: number;
  transmute: number;
  protocol: number;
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
  total_wal_value: number;
  lst_value: number;
}

export interface StakedWalAdded {
  node_id: string;
  lst: string;
  staked_wal: string;
  activation_epoch: number;
  value: number;
  idx: number;
  wal_epoch: number;
  joined: boolean;
}

export interface StakedWalRemoved {
  node_id: string;
  lst: string;
  staked_wal: string;
  activation_epoch: number;
  split: boolean;
  principal: number;
  total_wal_value: number;
  wal_epoch: number;
}

export type TSUIEvent =
  | StartSuperAdminTransfer
  | FinishSuperAdminTransfer
  | NewAdmin
  | RevokeAdmin
  | NewLST
  | Mint
  | MintAfterVotesFinished
  | BurnTuskrStakeNFT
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
