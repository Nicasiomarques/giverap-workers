import { Sequelize } from "sequelize";

import { WwRepository } from "@/src/ports/out/ww-repository";

type buildGetMetricsRepository = (
  sequelize: Sequelize | null,
) => WwRepository["getMetrics"];

export const getMetricsRepository: buildGetMetricsRepository =
  (sequelize) => async () => {
    if (!sequelize) {
      return [];
    }

    const query = `
      WITH StakeAdded AS (
        SELECT
          lst,
          SUM(value::numeric) AS total_minted
        FROM staked_wal_added
        GROUP BY lst
      ),

           StakeRemoved AS (
             SELECT
               lst,
               SUM(total_wal_value::numeric) AS total_burned
             FROM staked_wal_removed
             GROUP BY lst
           ),

           FeeValues AS (
             SELECT
               lst,
               SUM(fee::numeric) / 1e9 AS total_fee,
               SUM(protocol_fee::numeric) / 1e9 AS total_protocol_fee
             FROM (
                    SELECT lst, fee, protocol_fee FROM "mint" UNION ALL
                    SELECT lst, fee, protocol_fee FROM "mint_after_votes_finished" UNION ALL
                    SELECT lst, fee, protocol_fee FROM "burn_lst"
                  ) AS combined_events
             GROUP BY lst
           ),

           UserValues AS (
             SELECT
               lst,
               COUNT(DISTINCT sender) AS total_users
             FROM (
                    SELECT lst, sender FROM "mint"
                    UNION ALL
                    SELECT lst, sender FROM "mint_after_votes_finished"
                    UNION ALL
                    SELECT lst, sender FROM "burn_lst"
                  ) AS combined_users
             GROUP BY lst
           )

      SELECT
        COALESCE(m.lst, b.lst, f.lst, u.lst) AS lst,
        (COALESCE(m.total_minted, 0) - COALESCE(b.total_burned, 0)) / 1e9 AS tvl,
        COALESCE(f.total_fee, 0) AS total_fee,
        COALESCE(f.total_protocol_fee, 0) AS total_protocol_fee,
        COALESCE(u.total_users, 0) AS total_users
      FROM StakeAdded m
             FULL OUTER JOIN StakeRemoved b ON m.lst = b.lst
             FULL OUTER JOIN FeeValues f ON COALESCE(m.lst, b.lst) = f.lst
             FULL OUTER JOIN UserValues u ON COALESCE(m.lst, b.lst, f.lst) = u.lst
      ORDER BY tvl DESC;
    `;

    const [results] = await sequelize.query(query);
    return results as {
      lst: string;
      total_fee: string;
      total_protocol_fee: string;
      total_users: number;
      tvl: string;
    }[];
  };
