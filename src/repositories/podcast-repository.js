import fs from "fs/promises"

const pathBD = "src/repositories/db-podcast.json"
const data = await fs.readFile(pathBD, "utf-8")

export const repositoryPodcast = async () => {
    try {
        let rowData = data ? JSON.parse(data) : []
        return rowData

    } catch (error) {
        console.log(`Database não foi encontrado: ${error}`)
    }
}

export const repositoryFilterEpisode = async(podcastName) =>{
    try {
        let rowData = data ? JSON.parse(data) : []
        rowData = rowData.filter((el) => el.podcastName === podcastName)
        return rowData
    } catch (error) {
       console.log(`Database não foi encontrado: ${error}`)
    }
}

