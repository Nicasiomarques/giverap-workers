import { createClient, RedisClientType } from "redis";

const RedisConnection = {
  connection: null as null | RedisClientType,

  async getConnection() {
    try {
      if (!this.connection) {
        this.connection = createClient({ url: process.env.REDIS_URL });

        this.connection.on("connect", () =>
          console.log("Connection to Redis established."),
        );
        this.connection.on("error", (err) =>
          console.error("Error connecting to Redis:", err),
        );

        await this.connection.connect();
      }

      return this.connection;
    } catch (error) {
      console.error("Error connecting to Redis:", error);
      throw error;
    }
  },

  async disconnect() {
    if (this.connection) {
      try {
        await this.connection.disconnect();
        console.log("Connection to Redis closed.");
        this.connection = null;
      } catch (error) {
        console.error("Error disconnecting from Redis:", error);
      }
    }
  },
};

export default RedisConnection;
