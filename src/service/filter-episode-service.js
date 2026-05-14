import { repositoryFilterEpisode } from "../repositories/podcast-repository.js"


export const serviceFilterEpisode = async (podcastName) => {

    const queryString = podcastName.split("?p=")[1] || ""
    const data = await repositoryFilterEpisode(queryString);
    return data

}