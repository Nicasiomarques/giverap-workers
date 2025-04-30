import { QueryTypes, Sequelize } from "sequelize";

import { WwRepository } from "@/src/ports/out/ww-repository";

type buildGetTotalUsersRepository = (
  sequelize: Sequelize | null,
) => WwRepository["getTotalUsers"];

export const getTotalUsersRepository: buildGetTotalUsersRepository =
  (sequelize) => async () => {
    if (!sequelize) {
      return 0;
    }

    const query = `
    SELECT 
          COUNT(DISTINCT sender) AS total_users
      FROM (
          SELECT sender FROM "mint"
          UNION ALL
          SELECT sender FROM "mint_after_votes_finished"
          UNION ALL
          SELECT sender FROM "burn_lst"
      ) AS combined_senders;
    `;
    const result = await sequelize.query<{ total_users: number }>(query, {
      type: QueryTypes.SELECT,
      plain: true,
    });

    return result?.total_users ?? 0;
  };
