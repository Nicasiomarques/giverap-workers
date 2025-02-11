import { Coin } from "@/src/core/domain/types";

const coins: ReadonlyArray<Coin> = [
  {
    id: "1",
    name: "Mysten Labs Token",
    symbol: "MIST",
    type: "0x2::coin::Coin<0x2::sui::SUI>",
    description: "Core token associated with the Mysten Labs team behind Sui.",
  },
  {
    id: "2",
    name: "Sui Name Service",
    symbol: "SNS",
    type: "0x3::sns::SNS",
    description:
      "Token for the decentralized domain name service on the Sui network.",
  },
  {
    id: "3",
    name: "Turbos Finance Token",
    symbol: "TURBOS",
    type: "0x4::turbos::Token",
    description:
      "Native token for Turbos Finance, a decentralized trading platform on Sui.",
  },
  {
    id: "4",
    name: "BlueMove Token",
    symbol: "MOVE",
    type: "0x5::bluemove::Token",
    description:
      "Utility token for BlueMove, an NFT marketplace on the Sui blockchain.",
  },
  {
    id: "5",
    name: "Cetus Token",
    symbol: "CETUS",
    type: "0x6::cetus::Token",
    description: "Token for Cetus, an AMM and DEX on the Sui blockchain.",
  },
  {
    id: "6",
    name: "MovEX Token",
    symbol: "MOV",
    type: "0x7::movex::Token",
    description:
      "Native token for MovEX, a decentralized exchange and liquidity hub on Sui.",
  },
  {
    id: "7",
    name: "Suiswap Token",
    symbol: "SSP",
    type: "0x8::suiswap::Token",
    description: "Utility and governance token for Suiswap, a DEX on Sui.",
  },
  {
    id: "8",
    name: "Pontem Network Token",
    symbol: "PONT",
    type: "0x9::pontem::Token",
    description:
      "Cross-chain token for Pontem Network, bridging its ecosystem to Sui.",
  },
  {
    id: "9",
    name: "Keepsake Token",
    symbol: "KPSK",
    type: "0xA::keepsake::Token",
    description:
      "Governance and transaction token for Keepsake, an NFT platform on Sui.",
  },
  {
    id: "10",
    name: "SuiPad Token",
    symbol: "SPAD",
    type: "0xB::suipad::Token",
    description:
      "Native token for SuiPad, a launchpad platform for Sui-based projects.",
  },
];

export default coins;
