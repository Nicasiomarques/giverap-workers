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
    WITH MintValues AS (
    SELECT 
        lst AS lst,
        SUM(wal_value::numeric) AS total_minted
    FROM (
        SELECT lst, wal_value FROM "mint"
        UNION ALL
        SELECT lst, wal_value FROM "mint_after_votes_finished"
    ) AS combined_mints
    GROUP BY lst
    ),

    BurnValues AS (
        SELECT 
            lst AS lst, 
            SUM(wal_value::numeric) AS total_burned
        FROM "burn_lst"
        GROUP BY lst
    ),

    FeeValues AS (
        SELECT 
            lst AS lst, 
            SUM(fee::numeric) / 1000000000 AS total_fee,
            SUM(protocol_fee::numeric) / 1000000000 AS total_protocol_fee
        FROM (
            SELECT lst, fee, protocol_fee FROM "mint"
            UNION ALL
            SELECT lst, fee, protocol_fee FROM "mint_after_votes_finished"
            UNION ALL
            SELECT lst, fee, protocol_fee FROM "burn_lst"
        ) AS combined_events
        GROUP BY lst
    ),

    UserValues AS (
        SELECT 
            lst AS lst,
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
        (COALESCE(total_minted, 0) - COALESCE(total_burned, 0)) / 1000000000 AS tvl,
        COALESCE(total_fee, 0) AS total_fee,
        COALESCE(total_protocol_fee, 0) AS total_protocol_fee,
        COALESCE(total_users, 0) AS total_users
    FROM MintValues m
    FULL OUTER JOIN BurnValues b ON m.lst = b.lst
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
