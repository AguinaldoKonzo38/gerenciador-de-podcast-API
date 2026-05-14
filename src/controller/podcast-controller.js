import { serviceListEpisode } from "../service/list-episodes.js"
import {serviceFilterEpisode} from "../service/filter-episode-service.js"
import { StatusCode } from "../../utils/status-code.js"

export const getListEpisodes = async (request, response) => {
    const content = await serviceListEpisode()

    response.writeHead(StatusCode.OK, { "Content-Type": "application/json" })
    response.end(JSON.stringify(content))
}

export const getFilterEpisode = async (request, response) => {

    const content = await serviceFilterEpisode(request.url)

    response.writeHead(StatusCode.OK, { "Content-Type": "application/json" })
    response.end(JSON.stringify(content))
}
