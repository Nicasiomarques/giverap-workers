import coinsDb from "@/src/adapters/db/memory/coins-db";
import {fetchCoins} from "@/src/core/usecases";

const makeSut = () => {
  const fetchCoinsRepository = jest.fn().mockResolvedValue(coinsDb);
  const sut = fetchCoins({fetchCoinsRepository})
  return {
    sut,
    fetchCoinsRepository
  }
}

describe("fetchCoins", () => {
  it('Should call fetchCoinsRepository one time', async () => {
    const {sut, fetchCoinsRepository} = makeSut();
    await sut();
    expect(fetchCoinsRepository).toHaveBeenCalledTimes(1);
  })

  it('Should throw if fetchCoinsRepository throws', async () => {
    const {sut, fetchCoinsRepository} = makeSut();
    const error = new Error("Error fetch coins");
    fetchCoinsRepository.mockRejectedValue(error);
    const promise = sut();
    expect(promise).rejects.toThrow(error);
  })

  it('Should return a list of coins on success', async () => {
    const { sut } = makeSut();
    const result = await sut();
    expect(result).toEqual(coinsDb);
  });
})