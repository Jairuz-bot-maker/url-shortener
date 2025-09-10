import { getAllLinks } from '../../lib/links'

export default function handler(req, res) {
const links = getAllLinks()
res.status(200).json(links)
}