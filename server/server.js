import fs from 'fs'
import express from 'express'
import cors from 'cors'

const app = express()
app.use(express.json())
app.use(cors())

app.post('/api/login', (req, res) => {
    const userData = req.body

    fs.writeFile('./server/usernames.json', JSON.stringify(userData, null, 2), (err) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to write file' })
        }
        res.json({ message: 'Data saved successfully!' })
    });
})

app.listen(8000, () => console.log('Server running on port 5000'));