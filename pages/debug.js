import { useEffect, useState } from 'react'

export default function Debug() {
const [links, setLinks] = useState([])

useEffect(() => {
fetch('/api/links')
.then(res => res.json())
.then(data => setLinks(data))
}, [])

return (
<div style={{ padding: '2rem' }}>
<h1>Link salvati nel database</h1>
<table border="1" cellPadding="6" style={{ borderCollapse: 'collapse' }}>
<thead>
<tr>
<th>ID corto</th>
<th>URL</th>
<th>Creato il</th>
</tr>
</thead>
<tbody>
{links.map(link => (
<tr key={link.id}>
<td>{link.id}</td>
<td>
<a href={link.url} target="_blank" rel="noreferrer">
{link.url}
</a>
</td>
<td>{link.createdAtFormatted}</td>
</tr>
))}
</tbody>
</table>
</div>
)
}