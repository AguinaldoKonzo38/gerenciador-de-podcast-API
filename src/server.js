import * as http from "http"

import { getFilterEpisode, getListEpisodes } from "./controller/podcast-controller.js"
import { Routes } from "./routes/routes.js"
import { HttpMethods } from "../utils/http-methods.js"

const server = http.createServer(
    async (request, response) => {

        const [baseUrl, queryString] = request.url.split("?") ?? ["", ""]

        if (request.method === HttpMethods.GET && baseUrl === Routes.LIST) {
            await getListEpisodes(request, response)
        }

        if (request.method === HttpMethods.GET && baseUrl === Routes.PODCAST) {
            await getFilterEpisode(request, response)
        }
    })

const port = process.env.PORT

server.listen(port, () => {
    console.log(`Servidor iniciado em: http://localhost:${port}`)
})