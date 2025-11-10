export const getRelativeEndDate = (durationInDays: number) => {
    const ONE_DAY_IN_MS = 86400000;
    const startDate = new Date().toISOString();
    const endDate = new Date(Date.now() + durationInDays * ONE_DAY_IN_MS).toISOString();
    return { startDate, endDate };
};
