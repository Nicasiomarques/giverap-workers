const coin = {
  type: "object",
  properties: {
    id: { type: "string" },
    name: { type: "string" },
    symbol: { type: "string" },
    description: { type: "string" },
    type: { type: "string" },
  },
  example: {
    id: "0x89b04ba87f8832d4d76e17a1c9dce72eb3e64d372cf02012b8d2de5384faeef0",
    name: "ETH by Sui Bridge",
    symbol: "ETH",
    description: "Bridged Ether by Sui Bridge",
    type: "0xd0e89b2af5e4910726fbcd8b8dd37bb79b29e5f83f7491bca830e94f7f226d29::eth::ETH",
  },
};

export const fetchCoinsControllerSchema = {
  schema: {
    description: "Get a list of  coins and yours metadata",
    response: {
      200: {
        type: "array",
        items: coin,
      },
      500: {
        type: "object",
        properties: {
          statusCode: {
            type: "integer",
          },
          code: {
            type: "string",
          },
          error: {
            type: "string",
          },
          message: {
            type: "string",
          },
        },
        example: {
          statusCode: 500,
          code: "INTERNAL_ERROR",
          error: "Internal Server Error",
          message: "Unable to complete request",
        },
      },
    },
  },
};
