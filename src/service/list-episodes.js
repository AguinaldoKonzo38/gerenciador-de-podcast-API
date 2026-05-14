import {repositoryPodcast} from "../repositories/podcast-repository.js"

export const serviceListEpisode = async () =>{
    const data = await repositoryPodcast()
    return data
}